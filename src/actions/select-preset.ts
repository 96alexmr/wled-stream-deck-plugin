import {
  action,
  DidReceiveSettingsEvent,
  KeyUpEvent,
  SingletonAction,
  WillAppearEvent,
} from "@elgato/streamdeck";
import { activatePreset } from "../wled";

type Settings = { wledIp?: string; presetId?: number; presetName?: string; customLabel?: string };

@action({ UUID: "me.alexmr.wled-controller.select-preset" })
export class SelectPreset extends SingletonAction<Settings> {
  async onWillAppear(ev: WillAppearEvent<Settings>): Promise<void> {
    const { presetName, customLabel } = ev.payload.settings;
    if (ev.action.isKey()) {
      await ev.action.setTitle(customLabel || presetName || "Preset");
    }
  }

  async onDidReceiveSettings(ev: DidReceiveSettingsEvent<Settings>): Promise<void> {
    const { presetName, customLabel } = ev.payload.settings;
    if (ev.action.isKey()) {
      await ev.action.setTitle(customLabel || presetName || "Preset");
    }
  }

  async onKeyUp(ev: KeyUpEvent<Settings>): Promise<void> {
    if (!ev.action.isKey()) return;
    const { wledIp, presetId } = ev.payload.settings;
    if (!wledIp || presetId === undefined) {
      await ev.action.showAlert();
      return;
    }
    try {
      await activatePreset(wledIp, presetId);
      await ev.action.showOk();
    } catch {
      await ev.action.showAlert();
    }
  }
}
