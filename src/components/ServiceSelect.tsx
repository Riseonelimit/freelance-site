import { useId, useState } from 'react'
import * as Select from '@radix-ui/react-select'
import { CaretDownIcon } from '@phosphor-icons/react/dist/csr/CaretDown'
import { CaretUpIcon } from '@phosphor-icons/react/dist/csr/CaretUp'
import { CheckIcon } from '@phosphor-icons/react/dist/csr/Check'
import { services, type ServiceId } from '../content'
import './ServiceSelect.css'

const undecided = 'undecided'
const labels: Record<ServiceId, string> = {
  web: 'Websites',
  brand: 'Logos & branding',
  content: 'Posts & content',
  apps: 'Apps & tools',
}
const serviceOptions = services.map(({ id }) => ({ value: id, label: labels[id] }))
const enquiryOptions = [{ value: undecided, label: 'Still working it out' }, ...serviceOptions]

export function ServiceSelect({
  variant,
  value,
  onChange,
}: {
  variant: 'example' | 'enquiry'
  value: string
  onChange: (value: string) => void
}) {
  const id = useId()
  const [trigger, setTrigger] = useState<HTMLButtonElement | null>(null)
  const enquiry = variant === 'enquiry'
  const options = enquiry ? enquiryOptions : serviceOptions

  return (
    <div className={'service-select service-select-' + variant}>
      <label id={id + '-label'} htmlFor={id}>
        {enquiry ? 'What do you need?' : 'Choose a service'}
      </label>
      {enquiry && <input type="hidden" name="focus" value={value} />}
      <Select.Root
        value={value || undecided}
        onValueChange={(next) => onChange(next === undecided ? '' : next)}
      >
        <Select.Trigger
          id={id}
          ref={setTrigger}
          className="select-trigger"
          aria-labelledby={id + '-label'}
        >
          <Select.Value />
          <Select.Icon className="select-caret">
            <CaretDownIcon aria-hidden="true" />
          </Select.Icon>
        </Select.Trigger>
        <Select.Portal container={trigger?.closest('dialog') ?? undefined}>
          <Select.Content
            className="select-menu"
            position="popper"
            sideOffset={5}
            collisionPadding={9}
          >
            <Select.ScrollUpButton className="select-scroll">
              <CaretUpIcon aria-hidden="true" />
            </Select.ScrollUpButton>
            <Select.Viewport className="select-options">
              {options.map((option) => (
                <Select.Item key={option.value} value={option.value} className="select-option">
                  <Select.ItemText>{option.label}</Select.ItemText>
                  <Select.ItemIndicator>
                    <CheckIcon weight="bold" aria-hidden="true" />
                  </Select.ItemIndicator>
                </Select.Item>
              ))}
            </Select.Viewport>
            <Select.ScrollDownButton className="select-scroll">
              <CaretDownIcon aria-hidden="true" />
            </Select.ScrollDownButton>
          </Select.Content>
        </Select.Portal>
      </Select.Root>
    </div>
  )
}
