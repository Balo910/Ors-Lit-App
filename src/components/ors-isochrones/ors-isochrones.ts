import { LitElement, html, css } from "lit";
import { customElement, state } from "lit/decorators.js";
import "@vaadin/text-field";
import noUiSlider, { API } from "nouislider";
import "nouislider/dist/nouislider.css";

type SliderEl = HTMLElement & { noUiSlider?: API };

@customElement("ors-isochrones")
export class OrsIsochrones extends LitElement {
  static styles = css`
    .slider {
      margin: 16px 0;
    }
  `;

  @state() rangeKm = 15;
  @state() intervalKm = 3;

  firstUpdated() {
  const rangeSlider = this.shadowRoot!.getElementById("range") as SliderEl;

  noUiSlider.create(rangeSlider, {
    start: [15],
    step: 1,
    range: { min: 2, max: 15 },
  });

  rangeSlider.noUiSlider!.on("update", ([v]) => {
    this.rangeKm = Number(v);
    if (this.intervalKm > this.rangeKm) {
      this.intervalKm = this.rangeKm;
    }
    this.emitChange();
  });

  const intervalSlider = this.shadowRoot!.getElementById("interval") as SliderEl;

  noUiSlider.create(intervalSlider, {
    start: [3],
    step: 1,
    range: { min: 1, max: 10 },
  });

  intervalSlider.noUiSlider!.on("update", ([v]) => {
    this.intervalKm = Math.min(Number(v), this.rangeKm);
    this.emitChange();
  });
}

  emitChange() {
    this.dispatchEvent(
      new CustomEvent("isochrone-params-changed", {
        detail: {
          range: this.rangeKm * 1000,
          interval: this.intervalKm * 1000,
        },
        bubbles: true,
        composed: true,
      })
    );
  }

  render() {
    return html`
      <vaadin-text-field
        label="Adres"
        placeholder="Wpisz adres"
      ></vaadin-text-field>

      <div class="slider">
        <label>Zasięg: ${this.rangeKm} km</label>
        <div id="range"></div>
      </div>

      <div class="slider">
        <label>Interwał: ${this.intervalKm} km</label>
        <div id="interval"></div>
      </div>
    `;
  }
}
