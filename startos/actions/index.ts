import { sdk } from '../sdk'
import { gatewaySettings } from './settings'

export const actions = sdk.Actions.of().addAction(gatewaySettings)
