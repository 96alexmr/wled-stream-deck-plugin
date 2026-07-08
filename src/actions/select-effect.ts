import {
  action,
  DidReceiveSettingsEvent,
  KeyUpEvent,
  SingletonAction,
  WillAppearEvent,
} from "@elgato/streamdeck";
import { activateEffect } from "../wled";

type Settings = { wledIp?: string; effectId?: number; effectName?: string };

@action({ UUID: "me.alexmr.wled-controller.select-effect" })
export class SelectEffect extends SingletonAction<Settings> {
  async onWillAppear(ev: WillAppearEvent<Settings>): Promise<void> {
    const { effectName } = ev.payload.settings;
    if (ev.action.isKey()) {
      await ev.action.setTitle(effectName ?? "Effect");
    }
  }

  async onDidReceiveSettings(ev: DidReceiveSettingsEvent<Settings>): Promise<void> {
    const { effectName } = ev.payload.settings;
    if (ev.action.isKey()) {
      await ev.action.setTitle(effectName ?? "Effect");
    }
  }

  async onKeyUp(ev: KeyUpEvent<Settings>): Promise<void> {
    if (!ev.action.isKey()) return;
    const { wledIp, effectId } = ev.payload.settings;
    if (!wledIp || effectId === undefined) {
      await ev.action.showAlert();
      return;
    }
    try {
      await activateEffect(wledIp, effectId);
      await ev.action.showOk();
    } catch {
      await ev.action.showAlert();
    }
  }
}
