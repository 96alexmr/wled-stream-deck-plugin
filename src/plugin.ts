import streamDeck from "@elgato/streamdeck";
import { PowerToggle } from "./actions/power-toggle";
import { SelectPreset } from "./actions/select-preset";
import { SelectEffect } from "./actions/select-effect";
import { SetColor } from "./actions/set-color";
import { Brightness } from "./actions/brightness";
import { Status } from "./actions/status";

streamDeck.actions.registerAction(new PowerToggle());
streamDeck.actions.registerAction(new SelectPreset());
streamDeck.actions.registerAction(new SelectEffect());
streamDeck.actions.registerAction(new SetColor());
streamDeck.actions.registerAction(new Brightness());
streamDeck.actions.registerAction(new Status());

streamDeck.connect();
