import assert from 'node:assert/strict'
import test from 'node:test'
// The test runs after the build and exercises the emitted module Companion loads.
// eslint-disable-next-line n/no-unpublished-import
import { UpdateVariableDefinitions } from '../dist/variables.js'

test('defines variables for the final GPI and GPO ports', () => {
	let definitions = {}

	UpdateVariableDefinitions({
		DestCount: 0,
		SrcCount: 0,
		GpiCount: 2,
		GpoCount: 3,
		setVariableDefinitions(value) {
			definitions = value
		},
	})

	assert.equal(definitions.gpi_2_raw?.name, 'GPI 2 Raw')
	assert.equal(definitions.gpi_2_pin_5_state?.name, 'GPI 2 Pin 5 State')
	assert.equal(definitions.gpo_3_raw?.name, 'GPO 3 Raw')
	assert.equal(definitions.gpo_3_pin_5_state?.name, 'GPO 3 Pin 5 State')
	assert.equal(definitions.gpi_3_raw, undefined)
	assert.equal(definitions.gpo_4_raw, undefined)
})
