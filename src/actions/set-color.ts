import {
  action,
  DidReceiveSettingsEvent,
  KeyUpEvent,
  SingletonAction,
  WillAppearEvent,
} from "@elgato/streamdeck";
import { setColor } from "../wled";
import { colorSvg } from "../util";

type Settings = { wledIp?: string; r?: number; g?: number; b?: number };

@action({ UUID: "me.alexmr.wled-controller.set-color" })
export class SetColor extends SingletonAction<Settings> {
  async onWillAppear(ev: WillAppearEvent<Settings>): Promise<void> {
    if (!ev.action.isKey()) return;
    const { r = 255, g = 255, b = 255 } = ev.payload.settings;
    await ev.action.setImage(colorSvg(r, g, b));
  }

  async onDidReceiveSettings(ev: DidReceiveSettingsEvent<Settings>): Promise<void> {
    if (!ev.action.isKey()) return;
    const { r = 255, g = 255, b = 255 } = ev.payload.settings;
    await ev.action.setImage(colorSvg(r, g, b));
  }

  async onKeyUp(ev: KeyUpEvent<Settings>): Promise<void> {
    if (!ev.action.isKey()) return;
    const { wledIp, r = 255, g = 255, b = 255 } = ev.payload.settings;
    if (!wledIp) {
      await ev.action.showAlert();
      return;
    }
    try {
      await setColor(wledIp, r, g, b);
      await ev.action.showOk();
    } catch {
      await ev.action.showAlert();
    }
  }
}
