import { useEffect, useState, type CSSProperties, type PointerEvent } from 'react'
import { useReducedMotion } from 'motion/react'
import { Activity, Check, Code2, Copy, Layers, Palette, Radio, Send } from 'lucide-react'
import { GithubIcon as Github } from './ui/GithubIcon'
import { discordAccount, profile, telegram } from '../data/portfolio'
import { useTypewriter } from '../hooks/useTypewriter'
import { useCopy } from '../lib/useCopy'

type DiscordStatus = 'online' | 'idle' | 'dnd' | 'offline'
type SyncState = 'loading' | 'live' | 'fallback'

interface LanyardData {
  discord_status: DiscordStatus
  activities?: { name: string; details?: string; state?: string; type?: number }[]
  listening_to_spotify?: boolean
  spotify?: { song: string; artist: string } | null
}

interface JapiProfile {
  id?: string
  username?: string
  global_name?: string | null
  avatar?: string | null
  avatarURL?: string | null
  defaultAvatarURL?: string | null
  banner_color?: string | null
  accent_color?: number | null
  avatar_decoration_data?: { asset?: string | null } | null
  clan?: { identity_guild_id?: string; identity_enabled?: boolean; tag?: string | null; badge?: string | null } | null
  createdAt?: string | null
}

const statusLabels: Record<DiscordStatus, string> = {
  online: 'Online',
  idle: 'Idle',
  dnd: 'Do not disturb',
  offline: 'Offline',
}

const DISCORD_ID =
  ((import.meta.env.VITE_DISCORD_USER_ID as string | undefined) || discordAccount.id).trim()

/** Live Discord profile (avatar, decoration, clan tag, name) from japi.rest. */
function useDiscordProfile() {
  const [data, setData] = useState<JapiProfile | null>(null)
  const [state, setState] = useState<SyncState>('loading')

  useEffect(() => {
    if (!DISCORD_ID) {
      setState('fallback')
      return
    }
    let alive = true
    let controller: AbortController | null = null

    const load = async () => {
      controller?.abort()
      controller = new AbortController()
      const timer = window.setTimeout(() => controller?.abort(), 9000)
      try {
        const response = await fetch(`https://japi.rest/discord/v1/user/${encodeURIComponent(DISCORD_ID)}`, {
          signal: controller.signal,
          headers: { Accept: 'application/json' },
        })
        if (!response.ok) throw new Error(`Discord lookup failed: ${response.status}`)
        const payload = await response.json()
        const profileData = payload?.data as JapiProfile | undefined
        if (!alive) return
        if (profileData && typeof profileData === 'object' && !('error' in profileData)) {
          setData(profileData)
          setState('live')
        } else {
          setState('fallback')
        }
      } catch {
        /* Third-party API unreachable — the bundled snapshot below still matches. */
        if (alive) setState((current) => (current === 'live' ? current : 'fallback'))
      } finally {
        window.clearTimeout(timer)
      }
    }

    load()
    const interval = window.setInterval(load, 60000)
    return () => {
      alive = false
      window.clearInterval(interval)
      controller?.abort()
    }
  }, [])

  return { data, state }
}

/** Optional live presence via Lanyard, if the account is in the Lanyard server. */
function useLanyard() {
  const [presence, setPresence] = useState<LanyardData | null>(null)

  useEffect(() => {
    if (!DISCORD_ID) return
    const controller = new AbortController()
    const timer = window.setTimeout(() => controller.abort(), 6000)
    fetch(`https://api.lanyard.rest/v1/users/${encodeURIComponent(DISCORD_ID)}`, { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : null))
      .then((payload) => {
        if (payload?.success && payload.data) setPresence(payload.data as LanyardData)
      })
      .catch(() => {
        /* Presence is optional and only shown when Lanyard actually knows the user. */
      })
      .finally(() => window.clearTimeout(timer))
    return () => {
      window.clearTimeout(timer)
      controller.abort()
    }
  }, [])

  return presence
}

function formatMemberSince(iso?: string | null) {
  if (!iso) return discordAccount.memberSince
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return discordAccount.memberSince
  return new Intl.DateTimeFormat('en-US', { month: 'short', year: 'numeric' }).format(date)
}

function withSize(url: string, size: number) {
  return `${url}${url.includes('?') ? '&' : '?'}size=${size}`
}

export function DiscordCard() {
  const { copied, copy } = useCopy(profile.discord)
  const presence = useLanyard()
  const { data, state } = useDiscordProfile()
  const reduce = useReducedMotion()
  const typed = useTypewriter(profile.typewriter, !reduce)
  const live = state === 'live' && data !== null

  const username = (live && data.username?.trim()) || discordAccount.username
  const displayName = (live && data.global_name?.trim()) || (live && data.username?.trim()) || discordAccount.displayName
  const memberSince = live ? formatMemberSince(data.createdAt) : discordAccount.memberSince

  const liveAvatar = live
    ? data.avatarURL
      ? withSize(data.avatarURL, 160)
      : data.defaultAvatarURL ?? null
    : null
  const avatarSrc = liveAvatar || profile.discordAvatar

  // Discord serves decoration presets as ~1.9 MB PNGs whatever size you ask
  // for, so the bundled WebP mirrors the live asset unless it has changed.
  const liveDecorationAsset = live ? data.avatar_decoration_data?.asset ?? null : discordAccount.decorationAsset
  const decorationSrc =
    liveDecorationAsset === null
      ? null
      : liveDecorationAsset === discordAccount.decorationAsset
        ? profile.discordDecoration
        : `https://cdn.discordapp.com/avatar-decoration-presets/${liveDecorationAsset}.png?size=160&passthrough=true`

  const clanTag = live ? (data.clan?.identity_enabled && data.clan.tag ? data.clan.tag : null) : discordAccount.clanTag
  const clanBadgeSrc = live
    ? data.clan?.identity_enabled && data.clan.identity_guild_id && data.clan.badge
      ? `https://cdn.discordapp.com/clan-badges/${data.clan.identity_guild_id}/${data.clan.badge}.png?size=64`
      : null
    : clanTag
      ? `https://cdn.discordapp.com/clan-badges/${discordAccount.clanGuildId}/${discordAccount.clanBadge}.png?size=64`
      : null

  const bannerColor = live && data.banner_color ? data.banner_color : '#232328'
  const cardStyle = { '--dcard-banner': bannerColor } as CSSProperties

  const activity = presence
    ? presence.listening_to_spotify && presence.spotify
      ? `Listening to ${presence.spotify.song} — ${presence.spotify.artist}`
      : presence.activities?.find((item) => item.name !== 'Discord' && item.name !== 'Spotify')?.name ?? null
    : null

  const onCardMove = (event: PointerEvent<HTMLElement>) => {
    if (reduce || event.pointerType !== 'mouse') return
    const el = event.currentTarget
    const rect = el.getBoundingClientRect()
    const nx = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width - 0.5) * 2))
    const ny = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height - 0.5) * 2))
    el.style.setProperty('--mx', `${event.clientX - rect.left}px`)
    el.style.setProperty('--my', `${event.clientY - rect.top}px`)
    el.style.setProperty('--nx', nx.toFixed(3))
    el.style.setProperty('--ny', ny.toFixed(3))
  }

  const onCardLeave = (event: PointerEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty('--nx', '0')
    event.currentTarget.style.setProperty('--ny', '0')
  }

  return (
    <article
      className="dcard glass-card"
      style={cardStyle}
      aria-label={`Discord profile card for ${displayName} (@${username})`}
      onPointerMove={onCardMove}
      onPointerLeave={onCardLeave}
    >
      <div className="dcard__banner" aria-hidden="true">
        <span className="dcard__banner-orb dcard__banner-orb--a" />
        <span className="dcard__banner-orb dcard__banner-orb--b" />
        <span className="dcard__banner-orb dcard__banner-orb--c" />
        <span className="dcard__banner-grid" />
        <span className="dcard__banner-word">{displayName}</span>
        <div className="dcard__banner-top">
          <span className="dcard__banner-tag">Discord profile</span>
          {presence ? (
            <span className="dcard__presence">
              <i className={`dcard__presence-dot dcard__presence-dot--${presence.discord_status}`} />
              {statusLabels[presence.discord_status]}
            </span>
          ) : live ? (
            <span className="dcard__presence">
              <i className="dcard__presence-dot dcard__presence-dot--synced" />
              Profile synced
            </span>
          ) : (
            <span className="dcard__banner-mark">✦</span>
          )}
        </div>
      </div>

      <div className="dcard__body">
        <div className={`dcard__avatar-wrap ${decorationSrc ? 'has-decoration' : ''}`}>
          <span className="dcard__avatar-ring" aria-hidden="true" />
          <img
            className="dcard__avatar"
            src={avatarSrc}
            alt={`${displayName}’s Discord avatar`}
            width={112}
            height={112}
            draggable={false}
            onError={(event) => {
              if (event.currentTarget.src.endsWith(profile.discordAvatar.replace('./', '/'))) return
              event.currentTarget.src = profile.discordAvatar
            }}
          />
          {decorationSrc ? (
            <img
              className="dcard__avatar-decoration"
              src={decorationSrc}
              alt=""
              width={150}
              height={150}
              draggable={false}
              loading="lazy"
              decoding="async"
              aria-hidden="true"
              onError={(event) => {
                /* If the live preset fails, fall back to the bundled copy. */
                if (!event.currentTarget.src.includes('discord-decoration')) {
                  event.currentTarget.src = profile.discordDecoration
                }
              }}
            />
          ) : null}
          <span className="dcard__dev-badge">DEV</span>
        </div>

        <h3 className="dcard__name">
          <span>{displayName}</span>
          <span className="dcard__verified" title="Main Developer" aria-label="Main Developer">
            <Check size={12} strokeWidth={3.2} />
          </span>
          {clanTag ? (
            <span className="dcard__clan" title={`Discord clan · ${clanTag}`}>
              {clanBadgeSrc ? (
                <img
                  src={clanBadgeSrc}
                  alt=""
                  width={14}
                  height={14}
                  aria-hidden="true"
                  onError={(event) => {
                    event.currentTarget.style.display = 'none'
                  }}
                />
              ) : null}
              {clanTag}
            </span>
          ) : null}
        </h3>
        <p className="dcard__handle">@{username}</p>

        <p className="dcard__typed">
          <span aria-hidden="true">{typed}</span>
          <span className="dcard__caret" aria-hidden="true" />
          <span className="sr-only">{profile.typewriter[0]}</span>
        </p>

        <ul className="dcard__badges" aria-label="Roles">
          <li className="dcard-badge">
            <Palette size={13} strokeWidth={2.1} aria-hidden="true" />
            ColorCC
          </li>
          <li className="dcard-badge">
            <Layers size={13} strokeWidth={2.1} aria-hidden="true" />
            LSPosed
          </li>
          <li className="dcard-badge">
            <Code2 size={13} strokeWidth={2.1} aria-hidden="true" />
            Luau
          </li>
        </ul>

        {activity ? (
          <p className="dcard__activity">
            <Activity size={14} strokeWidth={2.2} aria-hidden="true" />
            {activity}
          </p>
        ) : null}

        <p className="dcard__member">
          <span className="dcard__member-dot" aria-hidden="true" />
          Discord member since {memberSince}
        </p>

        <div className="dcard__divider" aria-hidden="true" />

        <div className="dcard__socials">
          <a
            href={profile.github.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub: addictedcaf (opens in a new tab)"
            title="GitHub · addictedcaf"
          >
            <Github size={19} />
          </a>
          <a
            href={profile.telegramPersonal.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Telegram: @Guestoss (opens in a new tab)"
            title="Telegram · @Guestoss"
          >
            <Send size={18} />
          </a>
          <a
            href={telegram.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Colored Modules Telegram channel (opens in a new tab)"
            title="Colored Modules"
          >
            <Radio size={19} />
          </a>
          <button
            type="button"
            className={copied ? 'is-copied' : ''}
            onClick={copy}
            aria-label={copied ? 'Discord username copied' : `Copy Discord username ${username}`}
            title="Copy Discord username"
          >
            {copied ? <Check size={19} strokeWidth={2.5} /> : <Copy size={18} />}
          </button>
        </div>

        <p className="dcard__copy-line" aria-live="polite">
          {copied ? `Copied ${username} to clipboard` : `Copy Discord · ${username}`}
        </p>
      </div>
    </article>
  )
}
