import { Fragment, useState } from 'react'
import { CaretDownIcon } from '@phosphor-icons/react/dist/csr/CaretDown'
import { processStages, services } from '../content'
import { useStudio } from './StudioUI'
import './ProcessSheet.css'

export function ProcessSheet() {
  const { activeService, selectService } = useStudio()
  const [openFold, setOpenFold] = useState<number | null>(0)

  return (
    <section
      className="process-section"
      id="process"
      data-navigation
      aria-labelledby="process-title"
    >
      <div className="shell process-inner">
        <header className="process-header">
          <h2 id="process-title">How we’d work together</h2>
          <label className="process-picker">
            Example for
            <span>
              <select
                value={activeService.id}
                onChange={(event) => {
                  const selected = services.find((service) => service.id === event.target.value)
                  if (selected) selectService(selected)
                }}
              >
                {services.map((service) => (
                  <option key={service.id} value={service.id}>
                    {service.short}
                  </option>
                ))}
              </select>
              <CaretDownIcon aria-hidden="true" />
            </span>
          </label>
        </header>

        <div className="process-leaflet">
          {processStages.map((title, index) => {
            const expanded = openFold === index
            const sample = activeService.process[index]
            const titleId = 'fold-title-' + index
            const panelId = 'fold-example-' + index
            return (
              <Fragment key={title}>
                <h3 className="fold-heading" style={{ gridColumn: index + 1 }}>
                  <button
                    type="button"
                    className="fold-button"
                    aria-expanded={expanded}
                    aria-controls={panelId}
                    onClick={() => setOpenFold(expanded ? null : index)}
                  >
                    <span id={titleId} className="fold-title">
                      {title}
                    </span>
                    <span className="fold-sign" aria-hidden="true" />
                    <span className="fold-item">{sample.item}</span>
                  </button>
                </h3>
                <div
                  className="fold-example"
                  id={panelId}
                  role="region"
                  aria-labelledby={titleId}
                  hidden={!expanded}
                >
                  <p>{sample.example}</p>
                </div>
              </Fragment>
            )
          })}
        </div>
      </div>
    </section>
  )
}
