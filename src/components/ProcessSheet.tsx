import { Fragment, useState, type CSSProperties } from 'react'
import { CaretDownIcon } from '@phosphor-icons/react/dist/csr/CaretDown'
import { processStages, services } from '../content'
import { FoldIllustration } from './FoldIllustration'
import { useStudio } from './StudioUI'
import './ProcessSheet.css'

export function ProcessSheet() {
  const { activeService, selectService } = useStudio()
  const [openFold, setOpenFold] = useState<number | null>(null)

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
          <p>Open a fold to follow a project.</p>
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
        <div className="foldout">
          {processStages.map((stage, index) => {
            const open = openFold === index
            const sample = activeService.process[index]
            const position = { '--column': index + 1 } as CSSProperties
            const titleId = 'fold-title-' + index
            const exampleId = 'fold-example-' + index
            return (
              <Fragment key={stage}>
                <h3 className="foldout-leaf" data-leaf={index} style={position}>
                  <button
                    className="fold-button"
                    type="button"
                    aria-expanded={open}
                    aria-controls={exampleId}
                    onClick={() => setOpenFold(open ? null : index)}
                  >
                    <span className="leaf-caption">
                      <span id={titleId}>{stage}</span>
                      <span className="leaf-sign" aria-hidden="true" />
                    </span>
                    <span className="leaf-item">{sample.item}</span>
                    <span className="leaf-impression">
                      <FoldIllustration stage={index} />
                    </span>
                  </button>
                </h3>
                <div
                  id={exampleId}
                  role="region"
                  aria-labelledby={titleId}
                  hidden={!open}
                  className="fold-example"
                  style={position}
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
