import {
  action,
  DidReceiveSettingsEvent,
  KeyAction,
  KeyUpEvent,
  SingletonAction,
  WillAppearEvent,
} from "@elgato/streamdeck";
import { getState } from "../wled";
import { colorSvg } from "../util";

type Settings = { wledIp?: string };

@action({ UUID: "me.alexmr.wled-controller.status" })
export class Status extends SingletonAction<Settings> {
  constructor() {
    super();
    setInterval(() => void this.pollAll(), 10_000);
  }

  async onWillAppear(ev: WillAppearEvent<Settings>): Promise<void> {
    if (!ev.action.isKey()) return;
    await this.refreshAction(ev.action, ev.payload.settings.wledIp);
  }

  async onDidReceiveSettings(ev: DidReceiveSettingsEvent<Settings>): Promise<void> {
    if (!ev.action.isKey()) return;
    await this.refreshAction(ev.action, ev.payload.settings.wledIp);
  }

  async onKeyUp(ev: KeyUpEvent<Settings>): Promise<void> {
    if (!ev.action.isKey()) return;
    await this.refreshAction(ev.action, ev.payload.settings.wledIp);
  }

  private async pollAll(): Promise<void> {
    for (const act of this.actions) {
      if (!act.isKey()) continue;
      const { wledIp } = await act.getSettings();
      await this.refreshAction(act, wledIp);
    }
  }

  private async refreshAction(act: KeyAction<Settings>, wledIp: string | undefined): Promise<void> {
    if (!wledIp) return;
    try {
      const state = await getState(wledIp);
      const pct = Math.round((state.bri / 255) * 100);
      const [r = 255, g = 255, b = 255] = state.seg?.[0]?.col?.[0] ?? [];
      await act.setTitle(state.on ? `${pct}%` : "OFF");
      await act.setImage(colorSvg(r, g, b));
    } catch {
      // Device unreachable — leave display unchanged
    }
  }
}
