import { action, KeyUpEvent, SingletonAction, WillAppearEvent } from "@elgato/streamdeck";
import { getState, togglePower } from "../wled";

type Settings = { wledIp?: string };

@action({ UUID: "me.alexmr.wled-controller.power-toggle" })
export class PowerToggle extends SingletonAction<Settings> {
  async onWillAppear(ev: WillAppearEvent<Settings>): Promise<void> {
    const { wledIp } = ev.payload.settings;
    if (!wledIp || !ev.action.isKey()) return;
    try {
      const state = await getState(wledIp);
      await ev.action.setState(state.on ? 1 : 0);
    } catch {
      // Device unreachable; leave state as-is
    }
  }

  async onKeyUp(ev: KeyUpEvent<Settings>): Promise<void> {
    const { wledIp } = ev.payload.settings;
    if (!ev.action.isKey()) return;
    if (!wledIp) {
      await ev.action.showAlert();
      return;
    }
    try {
      const isOn = await togglePower(wledIp);
      await ev.action.setState(isOn ? 1 : 0);
      await ev.action.showOk();
    } catch {
      await ev.action.showAlert();
    }
  }
}
