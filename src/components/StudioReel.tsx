import { XIcon } from '@phosphor-icons/react/dist/csr/X'
import { StudioDialog } from './StudioDialog'
import { imagePath } from '../content'

export function StudioReel({ onDismiss }: { onDismiss: () => void }) {
  const media = import.meta.env.BASE_URL + 'media/'
  return (
    <StudioDialog className="reel-dialog" titleId="reel-title" onDismiss={onDismiss}>
      <div className="reel-heading">
        <div>
          <p className="kicker">
            <span />
            Studio reel · 12 seconds
          </p>
          <h2 id="reel-title">
            Form <em>studies.</em>
          </h2>
        </div>
        <button
          type="button"
          className="circle-control"
          aria-label="Close studio reel"
          onClick={onDismiss}
        >
          <XIcon />
        </button>
      </div>
      <video
        controls
        autoPlay
        playsInline
        preload="metadata"
        poster={imagePath('studio-reel-poster')}
        width="720"
        height="1280"
        aria-label="Form studies, a silent studio reel"
        aria-describedby="reel-description"
      >
        <source src={media + 'form-studies.mp4'} type="video/mp4" />
        <track
          kind="captions"
          srcLang="en"
          label="English visual captions"
          src={media + 'form-studies.vtt'}
        />
        <a href={media + 'form-studies.mp4'}>Open the studio reel</a>
      </video>
      <p id="reel-description">A self-initiated motion study in rhythm, type and form.</p>
    </StudioDialog>
  )
}
