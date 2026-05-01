import streamDeck from "@elgato/streamdeck";

import { KidsButton1, KidsButton2, KidsButton3, KidsButton4, KidsButton5, KidsButton6 } from "./actions/kids-button";

// Trace logging keeps the hardware-to-plugin validation path visible during early development.
streamDeck.logger.setLevel("trace");

streamDeck.actions.registerAction(new KidsButton1());
streamDeck.actions.registerAction(new KidsButton2());
streamDeck.actions.registerAction(new KidsButton3());
streamDeck.actions.registerAction(new KidsButton4());
streamDeck.actions.registerAction(new KidsButton5());
streamDeck.actions.registerAction(new KidsButton6());

// Finally, connect to the Stream Deck.
streamDeck.connect();
