"use client"

import { ChevronRight } from "lucide-react"
import Select, { MultiValue, Options, components } from "react-select"

import { useState } from "react"

import addressData from "../../public/bangladesh-data.json"

/* eslint-disable */

type StateOption = {
  value: string
  label: string
  type: "state"
}

type CityOption = {
  value: string
  label: string
  type: "city"
  stateId: string
  cityId: string
  stateName: string
  cityName: string
}

type CombinedOption = {
  value: string
  label: string
  type: "combined"
}

type AddressOption = StateOption | CityOption | CombinedOption

export default function AddressSelect({selected, setSelected}) {
  const [menuIsOpen, setMenuIsOpen] = useState(false)
  const [expandedState, setExpandedState] = useState<string | null>(null)
 

// const firstPart = selected[0].value.split("-").slice(0, 2).join("-");
// console.log(firstPart); 


// const firstFour = selected[0].value.substring(0, 5);
// console.log(firstFour); 

  const buildGlobalOptions = (): Options<AddressOption> => {
    const options: AddressOption[] = []
    for (const [stateId, stateName] of Object.entries(
      addressData.country_states,
    )) {
      options.push({
        value: stateId,
        label: stateName as string,
        type: "state",
      })
      for (const [cityId, cityName] of Object.entries(
        addressData?.country_cities[stateId] || {},
      )) {
        options.push({
          value: `${stateId}-${cityId}`,
          label: `${stateName} → ${cityName}`,
          type: "city",
          stateId,
          cityId,
          stateName: stateName as string,
          cityName: cityName as string,
        })
      }
    }
    return options
  }

  const [options] = useState<Options<AddressOption>>(buildGlobalOptions)

  // ✅ Custom option UI
  const Option = (props: any) => (
    <components.Option {...props}>
      {props.data.type === "state" ? (
        <div className="flex w-full items-center justify-between">
          <span>{props.data.label}</span>
          <ChevronRight size={16} />
        </div>
      ) : (
        <span>{props.data.label}</span>
      )}
    </components.Option>
  )

  // ✅ Handle selection
  const handleChange = (newValue: MultiValue<AddressOption>) => {
    const last = newValue[newValue.length - 1]
    if (!last) {
      setSelected([])
      setExpandedState(null)
      return
    }

    if (last.type === "state") {
      setSelected([last])
      setExpandedState(last.value === expandedState ? null : last.value)
      setMenuIsOpen(true)
    } else if (last.type === "city") {
      const combined: CombinedOption = {
        value: `${last.stateId}-${last.cityId}`,
        label: `${last.stateName} → ${last.cityName}`,
        type: "combined",
      }
      setSelected([combined])
      setExpandedState(null)
      setMenuIsOpen(false)
    }
  }

  // ✅ Filter to show either states or cities
  const customFilter = (option: any, input: string) => {
    if (!input) {
      if (expandedState) {
        if (option.data.type === "state")
          return option.data.value === expandedState
        if (option.data.type === "city")
          return option.data.stateId === expandedState
        return false
      } else {
        return option.data.type === "state"
      }
    }
    return option.label.toLowerCase().includes(input.toLowerCase())
  }

  // ✅ Placeholder text
  const formatPlaceholder = () => {
    const state = selected.find((o) => o.type === "state")
    const city = selected.find((o) => o.type === "city")
    if (state && city) return `${state.label} → ${city.label}`
    if (state) return `${state.label} → [Select City]`
    return "Select State → City"
  }

  return (
    <div className="cursor-pointer z-[99999]">
      <label className="mb-2 block text-sm font-medium text-gray-700">
        Select Address *
      </label>
      <Select
      className="z-[999]"
        options={options}
        components={{ Option }}
        value={selected}
        onChange={handleChange}
        isMulti
        isClearable
        menuIsOpen={menuIsOpen}
        onMenuOpen={() => setMenuIsOpen(true)}
        onMenuClose={() => setMenuIsOpen(false)}
        closeMenuOnSelect={false}
        placeholder={formatPlaceholder()}
        filterOption={customFilter}
      />
      {/* {selected.length > 0 && (
        <p className="mt-3 text-sm text-gray-700">
        Selected: <strong>{selected[0].label}</strong>
        </p>
      )} */}
    </div>
  )
}
