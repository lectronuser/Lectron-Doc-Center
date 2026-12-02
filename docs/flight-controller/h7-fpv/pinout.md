# Pinout

Signals are on 2.54 mm solder pads; DEBUG and PWM1 are connectors. The red pad of each group marks pin 1.

<div class="pin-explorer" markdown>

<div class="pin-views" markdown>

<figure markdown>

<div class="pin-hotspots" markdown>

![H7 FPV solder pads and connectors](../../images/flight-controller/h7-fpv/h7-fpv-pinouts.png){ .lc-drawing }

</div>

<figcaption>Pads and connectors · red pad = pin 1</figcaption>
</figure>

</div>

<nav class="pin-index" aria-label="Connectors">
<a href="#conn-01" data-conn="01"><b>01</b> DEBUG</a>
<a href="#conn-02" data-conn="02"><b>02</b> PWM1 (ESC)</a>
</nav>

<div class="pin-legend"><span><i class="pin-dot pin-dot--power"></i>Power</span><span><i class="pin-dot pin-dot--gnd"></i>Ground</span><span><i class="pin-dot pin-dot--uart"></i>UART</span><span><i class="pin-dot pin-dot--i2c"></i>I2C</span><span><i class="pin-dot pin-dot--can"></i>CAN</span><span><i class="pin-dot pin-dot--pwm"></i>PWM</span><span><i class="pin-dot pin-dot--rc"></i>RC</span><span><i class="pin-dot pin-dot--gpio"></i>GPIO</span><span><i class="pin-dot pin-dot--spi"></i>SPI</span><span><i class="pin-dot pin-dot--debug"></i>Debug</span><span><i class="pin-dot pin-dot--eth"></i>Ethernet</span><span><i class="pin-dot pin-dot--adc"></i>Analog</span><span><i class="pin-dot pin-dot--one pin-dot--nc"></i>Pin 1</span></div>

<div class="pin-sheets">
<section class="pin-sheet" id="conn-01" data-conn="01">
<p class="pin-sheet__eyebrow">01 · Board · 6 pin</p>
<p class="pin-sheet__title">DEBUG</p>
<div class="pin-sheet__facts">
<div><span>Connector</span><b>6 pin</b></div>
<div><span>Interface</span><b>USART3 · SWD · SERIAL4</b></div>
<div><span>Location</span><b>Board</b></div>
</div>
<div class="pin-strip" aria-hidden="true"><span class="pin-dot pin-dot--power pin-dot--one" data-pin="1" title="1 · FMU 3V3"></span><span class="pin-dot pin-dot--uart" data-pin="2" title="2 · TX"></span><span class="pin-dot pin-dot--uart" data-pin="3" title="3 · RX"></span><span class="pin-dot pin-dot--debug" data-pin="4" title="4 · SWDIO"></span><span class="pin-dot pin-dot--debug" data-pin="5" title="5 · SWCLK"></span><span class="pin-dot pin-dot--gnd" data-pin="6" title="6 · GND"></span></div>
<table class="pin-table">
<thead><tr><th>Pin</th><th>Signal</th><th>Type</th><th>Level</th><th>Description</th></tr></thead>
<tbody>
<tr data-pin="1"><td>1</td><td class="pin-sig">FMU 3V3</td><td><span class="pin-type pin-type--power">Power</span></td><td class="pin-level">3.3 V</td><td>FMU 3.3 V reference</td></tr>
<tr data-pin="2"><td>2</td><td class="pin-sig">TX</td><td><span class="pin-type pin-type--uart">UART</span></td><td class="pin-level">3.3 V</td><td>USART3 TX</td></tr>
<tr data-pin="3"><td>3</td><td class="pin-sig">RX</td><td><span class="pin-type pin-type--uart">UART</span></td><td class="pin-level">3.3 V</td><td>USART3 RX</td></tr>
<tr data-pin="4"><td>4</td><td class="pin-sig">SWDIO</td><td><span class="pin-type pin-type--debug">Debug</span></td><td class="pin-level">3.3 V</td><td>SWD data</td></tr>
<tr data-pin="5"><td>5</td><td class="pin-sig">SWCLK</td><td><span class="pin-type pin-type--debug">Debug</span></td><td class="pin-level">3.3 V</td><td>SWD clock</td></tr>
<tr data-pin="6"><td>6</td><td class="pin-sig">GND</td><td><span class="pin-type pin-type--gnd">Ground</span></td><td class="pin-level">0 V</td><td>Ground</td></tr>
</tbody>
</table>
</section>
<section class="pin-sheet" id="conn-02" data-conn="02">
<p class="pin-sheet__eyebrow">02 · Board · 8 pin</p>
<p class="pin-sheet__title">PWM1 (ESC)</p>
<div class="pin-sheet__facts">
<div><span>Connector</span><b>8 pin</b></div>
<div><span>Interface</span><b>4in1 ESC · USART2 RX · SERIAL5</b></div>
<div><span>Location</span><b>Board</b></div>
</div>
<div class="pin-strip" aria-hidden="true"><span class="pin-dot pin-dot--power pin-dot--one" data-pin="1" title="1 · VIN"></span><span class="pin-dot pin-dot--adc" data-pin="2" title="2 · I_BAT"></span><span class="pin-dot pin-dot--eth" data-pin="3" title="3 · RX (2)"></span><span class="pin-dot pin-dot--pwm" data-pin="4" title="4 · FMU_CH1"></span><span class="pin-dot pin-dot--pwm" data-pin="5" title="5 · FMU_CH2"></span><span class="pin-dot pin-dot--pwm" data-pin="6" title="6 · FMU_CH3"></span><span class="pin-dot pin-dot--pwm" data-pin="7" title="7 · FMU_CH4"></span><span class="pin-dot pin-dot--gnd" data-pin="8" title="8 · GND"></span></div>
<table class="pin-table">
<thead><tr><th>Pin</th><th>Signal</th><th>Type</th><th>Level</th><th>Description</th></tr></thead>
<tbody>
<tr data-pin="1"><td>1</td><td class="pin-sig">VIN</td><td><span class="pin-type pin-type--power">Power</span></td><td class="pin-level">Battery</td><td>Battery voltage sense</td></tr>
<tr data-pin="2"><td>2</td><td class="pin-sig">I_BAT</td><td><span class="pin-type pin-type--adc">Analog</span></td><td class="pin-level">Analog</td><td>Battery current sense</td></tr>
<tr data-pin="3"><td>3</td><td class="pin-sig">RX (2)</td><td><span class="pin-type pin-type--eth">Ethernet</span></td><td class="pin-level">—</td><td>USART2 RX · ESC telemetry</td></tr>
<tr data-pin="4"><td>4</td><td class="pin-sig">FMU_CH1</td><td><span class="pin-type pin-type--pwm">PWM</span></td><td class="pin-level">3.3 V</td><td>Motor 1</td></tr>
<tr data-pin="5"><td>5</td><td class="pin-sig">FMU_CH2</td><td><span class="pin-type pin-type--pwm">PWM</span></td><td class="pin-level">3.3 V</td><td>Motor 2</td></tr>
<tr data-pin="6"><td>6</td><td class="pin-sig">FMU_CH3</td><td><span class="pin-type pin-type--pwm">PWM</span></td><td class="pin-level">3.3 V</td><td>Motor 3</td></tr>
<tr data-pin="7"><td>7</td><td class="pin-sig">FMU_CH4</td><td><span class="pin-type pin-type--pwm">PWM</span></td><td class="pin-level">3.3 V</td><td>Motor 4</td></tr>
<tr data-pin="8"><td>8</td><td class="pin-sig">GND</td><td><span class="pin-type pin-type--gnd">Ground</span></td><td class="pin-level">0 V</td><td>Ground</td></tr>
</tbody>
</table>
</section>
</div>

</div>

### Pad group next to the connectors

| Upper row | GND | GND | GND | GND | GND | TX1 | SCL1 | GND |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Lower row** | 5V | 12V | CAM IN | 5V | CAM TX | RX1 | SDA1 | **VIN** (pin 1) |

### Pad group on the left edge

| Left | Right |
| --- | --- |
| PWM8 | **PWM7** (pin 1) |
| PWM6 | PWM5 |
| GND | PWM9 |
| GND | RX5 |
| RX7 | TX7 |
| SCL4 | SDA4 |
| GND | 3V3 |
| GND | 5V |
| 5V | BZZR |

![H7 FPV DEBUG and PWM1 connectors](../../images/flight-controller/h7-fpv/h7-fpv-connectors.png){ .lc-drawing }

## **Wiring**

![H7 FPV wiring diagram](../../images/flight-controller/h7-fpv/h7-fpv-wiring.png){ .lc-drawing }
