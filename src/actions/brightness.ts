import {
  action,
  DidReceiveSettingsEvent,
  KeyUpEvent,
  SingletonAction,
  WillAppearEvent,
} from "@elgato/streamdeck";
import { setBrightness } from "../wled";

type Settings = { wledIp?: string; brightness?: number };

function pctLabel(brightness: number): string {
  return `${Math.round((brightness / 255) * 100)}%`;
}

@action({ UUID: "me.alexmr.wled-controller.brightness" })
export class Brightness extends SingletonAction<Settings> {
  async onWillAppear(ev: WillAppearEvent<Settings>): Promise<void> {
    if (!ev.action.isKey()) return;
    const { brightness = 128 } = ev.payload.settings;
    await ev.action.setTitle(pctLabel(brightness));
  }

  async onDidReceiveSettings(ev: DidReceiveSettingsEvent<Settings>): Promise<void> {
    if (!ev.action.isKey()) return;
    const { brightness = 128 } = ev.payload.settings;
    await ev.action.setTitle(pctLabel(brightness));
  }

  async onKeyUp(ev: KeyUpEvent<Settings>): Promise<void> {
    if (!ev.action.isKey()) return;
    const { wledIp, brightness = 128 } = ev.payload.settings;
    if (!wledIp) {
      await ev.action.showAlert();
      return;
    }
    try {
      await setBrightness(wledIp, brightness);
      await ev.action.showOk();
    } catch {
      await ev.action.showAlert();
    }
  }
}
