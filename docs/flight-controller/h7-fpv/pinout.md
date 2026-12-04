# Pinout

Signals are on 2.54 mm solder pads, labelled beside the board; the red pad of each group marks pin 1. DEBUG, PWM1 and USB are numbered: click one or use the buttons.

!!! note "Pin 1 Identification"
    <div class="pin-id" markdown>

    On every connector, **Pin 1** is the first row of the table and the square in the connector strip. Use the image to locate Pin 1 on the physical JST GH connector before wiring.

    ![JST GH Connector Pin Identification](../../images/autopilot/common/jst_gh_pin1.png){ width="420" }

    </div>

<div class="pin-explorer" markdown>

<div class="pin-views pin-views--single pin-views--drawn pin-views--case">
<figure class="is-wide">
<svg class="bp-svg bp-svg--case" viewBox="50 30 830 680" role="img" aria-label="H7 FPV: top of the board with the pad headers labelled" xmlns="http://www.w3.org/2000/svg">
<rect class="bp-pcb" x="345.0" y="200.0" width="488.0" height="500.0" rx="30"/>
<circle class="bp-hole" cx="383" cy="240" r="22"/><circle class="bp-hole-in" cx="383" cy="240" r="13"/><circle class="bp-hole" cx="383" cy="660" r="22"/><circle class="bp-hole-in" cx="383" cy="660" r="13"/><circle class="bp-hole" cx="795" cy="240" r="22"/><circle class="bp-hole-in" cx="795" cy="240" r="13"/><circle class="bp-hole" cx="795" cy="660" r="22"/><circle class="bp-hole-in" cx="795" cy="660" r="13"/>
<rect class="bp-chip" x="525.0" y="387.0" width="108.0" height="108.0" rx="4"/><text class="bp-chip-label" x="579" y="446" text-anchor="middle">STM32H743</text>
<rect class="bp-dark" x="660.0" y="318.0" width="80.0" height="80.0" rx="3"/><rect class="bp-dark" x="452.0" y="325.0" width="35.0" height="40.0" rx="2"/><rect class="bp-dark" x="476.0" y="448.0" width="40.0" height="24.0" rx="2"/><rect class="bp-dark" x="588.0" y="352.0" width="25.0" height="25.0" rx="2"/><rect class="bp-dark" x="736.0" y="563.0" width="70.0" height="45.0" rx="3"/>
<rect class="bp-metal" x="672.0" y="635.0" width="68.0" height="47.0" rx="8"/><circle class="bp-hole-in" cx="706" cy="658" r="11"/>
<rect class="bp-pad-frame" x="447.0" y="212.0" width="275.0" height="69.0" rx="3"/>
<circle class="bp-pad" cx="467.0" cy="230.0" r="9"/><circle class="bp-hole-in" cx="467.0" cy="230.0" r="4"/><circle class="bp-pad" cx="467.0" cy="263.0" r="9"/><circle class="bp-hole-in" cx="467.0" cy="263.0" r="4"/>
<circle class="bp-pad" cx="500.7" cy="230.0" r="9"/><circle class="bp-hole-in" cx="500.7" cy="230.0" r="4"/><circle class="bp-pad" cx="500.7" cy="263.0" r="9"/><circle class="bp-hole-in" cx="500.7" cy="263.0" r="4"/>
<circle class="bp-pad" cx="534.4" cy="230.0" r="9"/><circle class="bp-hole-in" cx="534.4" cy="230.0" r="4"/><circle class="bp-pad" cx="534.4" cy="263.0" r="9"/><circle class="bp-hole-in" cx="534.4" cy="263.0" r="4"/>
<circle class="bp-pad" cx="568.1" cy="230.0" r="9"/><circle class="bp-hole-in" cx="568.1" cy="230.0" r="4"/><circle class="bp-pad" cx="568.1" cy="263.0" r="9"/><circle class="bp-hole-in" cx="568.1" cy="263.0" r="4"/>
<circle class="bp-pad" cx="601.8" cy="230.0" r="9"/><circle class="bp-hole-in" cx="601.8" cy="230.0" r="4"/><circle class="bp-pad" cx="601.8" cy="263.0" r="9"/><circle class="bp-hole-in" cx="601.8" cy="263.0" r="4"/>
<circle class="bp-pad" cx="635.5" cy="230.0" r="9"/><circle class="bp-hole-in" cx="635.5" cy="230.0" r="4"/><circle class="bp-pad" cx="635.5" cy="263.0" r="9"/><circle class="bp-hole-in" cx="635.5" cy="263.0" r="4"/>
<circle class="bp-pad" cx="669.2" cy="230.0" r="9"/><circle class="bp-hole-in" cx="669.2" cy="230.0" r="4"/><circle class="bp-pad" cx="669.2" cy="263.0" r="9"/><circle class="bp-hole-in" cx="669.2" cy="263.0" r="4"/>
<circle class="bp-pad" cx="702.9" cy="230.0" r="9"/><circle class="bp-hole-in" cx="702.9" cy="230.0" r="4"/><circle class="bp-pad bp-pad--one" cx="702.9" cy="263.0" r="9"/><circle class="bp-hole-in" cx="702.9" cy="263.0" r="4"/>
<path class="bp-leader" d="M110 140 L447 212M862 140 L722 212"/>
<rect class="bp-legend-box" x="110.0" y="50.0" width="94.0" height="45.0" rx="0"/><text class="bp-legend-text" x="157.0" y="79.5" text-anchor="middle">GND</text>
<rect class="bp-legend-box" x="110.0" y="95.0" width="94.0" height="45.0" rx="0"/><text class="bp-legend-text" x="157.0" y="124.5" text-anchor="middle">5V</text>
<rect class="bp-legend-box" x="204.0" y="50.0" width="94.0" height="45.0" rx="0"/><text class="bp-legend-text" x="251.0" y="79.5" text-anchor="middle">GND</text>
<rect class="bp-legend-box" x="204.0" y="95.0" width="94.0" height="45.0" rx="0"/><text class="bp-legend-text" x="251.0" y="124.5" text-anchor="middle">12V</text>
<rect class="bp-legend-box" x="298.0" y="50.0" width="94.0" height="45.0" rx="0"/><text class="bp-legend-text" x="345.0" y="79.5" text-anchor="middle">GND</text>
<rect class="bp-legend-box" x="298.0" y="95.0" width="94.0" height="45.0" rx="0"/><text class="bp-legend-text" x="345.0" y="124.5" text-anchor="middle">CAM IN</text>
<rect class="bp-legend-box" x="392.0" y="50.0" width="94.0" height="45.0" rx="0"/><text class="bp-legend-text" x="439.0" y="79.5" text-anchor="middle">GND</text>
<rect class="bp-legend-box" x="392.0" y="95.0" width="94.0" height="45.0" rx="0"/><text class="bp-legend-text" x="439.0" y="124.5" text-anchor="middle">5V</text>
<rect class="bp-legend-box" x="486.0" y="50.0" width="94.0" height="45.0" rx="0"/><text class="bp-legend-text" x="533.0" y="79.5" text-anchor="middle">GND</text>
<rect class="bp-legend-box" x="486.0" y="95.0" width="94.0" height="45.0" rx="0"/><text class="bp-legend-text" x="533.0" y="124.5" text-anchor="middle">CAM TX</text>
<rect class="bp-legend-box" x="580.0" y="50.0" width="94.0" height="45.0" rx="0"/><text class="bp-legend-text" x="627.0" y="79.5" text-anchor="middle">TX1</text>
<rect class="bp-legend-box" x="580.0" y="95.0" width="94.0" height="45.0" rx="0"/><text class="bp-legend-text" x="627.0" y="124.5" text-anchor="middle">RX1</text>
<rect class="bp-legend-box" x="674.0" y="50.0" width="94.0" height="45.0" rx="0"/><text class="bp-legend-text" x="721.0" y="79.5" text-anchor="middle">SCL1</text>
<rect class="bp-legend-box" x="674.0" y="95.0" width="94.0" height="45.0" rx="0"/><text class="bp-legend-text" x="721.0" y="124.5" text-anchor="middle">SDA1</text>
<rect class="bp-legend-box" x="768.0" y="50.0" width="94.0" height="45.0" rx="0"/><text class="bp-legend-text" x="815.0" y="79.5" text-anchor="middle">GND</text>
<rect class="bp-legend-box" x="768.0" y="95.0" width="94.0" height="45.0" rx="0"/><text class="bp-legend-text bp-legend-text--one" x="815.0" y="124.5" text-anchor="middle">VIN</text>
<rect class="bp-pad-frame" x="358.0" y="296.0" width="63.0" height="302.0" rx="3"/>
<circle class="bp-pad" cx="371.0" cy="313.0" r="9"/><circle class="bp-hole-in" cx="371.0" cy="313.0" r="4"/><circle class="bp-pad bp-pad--one" cx="404.0" cy="313.0" r="9"/><circle class="bp-hole-in" cx="404.0" cy="313.0" r="4"/>
<circle class="bp-pad" cx="371.0" cy="346.6" r="9"/><circle class="bp-hole-in" cx="371.0" cy="346.6" r="4"/><circle class="bp-pad" cx="404.0" cy="346.6" r="9"/><circle class="bp-hole-in" cx="404.0" cy="346.6" r="4"/>
<circle class="bp-pad" cx="371.0" cy="380.2" r="9"/><circle class="bp-hole-in" cx="371.0" cy="380.2" r="4"/><circle class="bp-pad" cx="404.0" cy="380.2" r="9"/><circle class="bp-hole-in" cx="404.0" cy="380.2" r="4"/>
<circle class="bp-pad" cx="371.0" cy="413.8" r="9"/><circle class="bp-hole-in" cx="371.0" cy="413.8" r="4"/><circle class="bp-pad" cx="404.0" cy="413.8" r="9"/><circle class="bp-hole-in" cx="404.0" cy="413.8" r="4"/>
<circle class="bp-pad" cx="371.0" cy="447.4" r="9"/><circle class="bp-hole-in" cx="371.0" cy="447.4" r="4"/><circle class="bp-pad" cx="404.0" cy="447.4" r="9"/><circle class="bp-hole-in" cx="404.0" cy="447.4" r="4"/>
<circle class="bp-pad" cx="371.0" cy="481.0" r="9"/><circle class="bp-hole-in" cx="371.0" cy="481.0" r="4"/><circle class="bp-pad" cx="404.0" cy="481.0" r="9"/><circle class="bp-hole-in" cx="404.0" cy="481.0" r="4"/>
<circle class="bp-pad" cx="371.0" cy="514.6" r="9"/><circle class="bp-hole-in" cx="371.0" cy="514.6" r="4"/><circle class="bp-pad" cx="404.0" cy="514.6" r="9"/><circle class="bp-hole-in" cx="404.0" cy="514.6" r="4"/>
<circle class="bp-pad" cx="371.0" cy="548.2" r="9"/><circle class="bp-hole-in" cx="371.0" cy="548.2" r="4"/><circle class="bp-pad" cx="404.0" cy="548.2" r="9"/><circle class="bp-hole-in" cx="404.0" cy="548.2" r="4"/>
<circle class="bp-pad" cx="371.0" cy="581.8" r="9"/><circle class="bp-hole-in" cx="371.0" cy="581.8" r="4"/><circle class="bp-pad" cx="404.0" cy="581.8" r="9"/><circle class="bp-hole-in" cx="404.0" cy="581.8" r="4"/>
<path class="bp-leader" d="M268 240 L358 296M268 692 L358 598"/>
<rect class="bp-legend-box" x="68.0" y="240.0" width="100.0" height="50.2" rx="0"/><text class="bp-legend-text" x="118.0" y="272.1" text-anchor="middle">PWM8</text>
<rect class="bp-legend-box" x="168.0" y="240.0" width="100.0" height="50.2" rx="0"/><text class="bp-legend-text bp-legend-text--one" x="218.0" y="272.1" text-anchor="middle">PWM7</text>
<rect class="bp-legend-box" x="68.0" y="290.2" width="100.0" height="50.2" rx="0"/><text class="bp-legend-text" x="118.0" y="322.3" text-anchor="middle">PWM6</text>
<rect class="bp-legend-box" x="168.0" y="290.2" width="100.0" height="50.2" rx="0"/><text class="bp-legend-text" x="218.0" y="322.3" text-anchor="middle">PWM5</text>
<rect class="bp-legend-box" x="68.0" y="340.4" width="100.0" height="50.2" rx="0"/><text class="bp-legend-text" x="118.0" y="372.6" text-anchor="middle">GND</text>
<rect class="bp-legend-box" x="168.0" y="340.4" width="100.0" height="50.2" rx="0"/><text class="bp-legend-text" x="218.0" y="372.6" text-anchor="middle">PWM9</text>
<rect class="bp-legend-box" x="68.0" y="390.7" width="100.0" height="50.2" rx="0"/><text class="bp-legend-text" x="118.0" y="422.8" text-anchor="middle">GND</text>
<rect class="bp-legend-box" x="168.0" y="390.7" width="100.0" height="50.2" rx="0"/><text class="bp-legend-text" x="218.0" y="422.8" text-anchor="middle">RX5</text>
<rect class="bp-legend-box" x="68.0" y="440.9" width="100.0" height="50.2" rx="0"/><text class="bp-legend-text" x="118.0" y="473.0" text-anchor="middle">RX7</text>
<rect class="bp-legend-box" x="168.0" y="440.9" width="100.0" height="50.2" rx="0"/><text class="bp-legend-text" x="218.0" y="473.0" text-anchor="middle">TX7</text>
<rect class="bp-legend-box" x="68.0" y="491.1" width="100.0" height="50.2" rx="0"/><text class="bp-legend-text" x="118.0" y="523.2" text-anchor="middle">SCL4</text>
<rect class="bp-legend-box" x="168.0" y="491.1" width="100.0" height="50.2" rx="0"/><text class="bp-legend-text" x="218.0" y="523.2" text-anchor="middle">SDA4</text>
<rect class="bp-legend-box" x="68.0" y="541.3" width="100.0" height="50.2" rx="0"/><text class="bp-legend-text" x="118.0" y="573.4" text-anchor="middle">GND</text>
<rect class="bp-legend-box" x="168.0" y="541.3" width="100.0" height="50.2" rx="0"/><text class="bp-legend-text" x="218.0" y="573.4" text-anchor="middle">3V3</text>
<rect class="bp-legend-box" x="68.0" y="591.6" width="100.0" height="50.2" rx="0"/><text class="bp-legend-text" x="118.0" y="623.7" text-anchor="middle">GND</text>
<rect class="bp-legend-box" x="168.0" y="591.6" width="100.0" height="50.2" rx="0"/><text class="bp-legend-text" x="218.0" y="623.7" text-anchor="middle">5V</text>
<rect class="bp-legend-box" x="68.0" y="641.8" width="100.0" height="50.2" rx="0"/><text class="bp-legend-text" x="118.0" y="673.9" text-anchor="middle">5V</text>
<rect class="bp-legend-box" x="168.0" y="641.8" width="100.0" height="50.2" rx="0"/><text class="bp-legend-text" x="218.0" y="673.9" text-anchor="middle">BZZR</text>
<a class="pin-conn" href="#conn-01" data-conn="01" aria-label="1 DEBUG"><title>1 · DEBUG</title><rect class="bp-housing" x="760.0" y="286.0" width="58.0" height="106.0" rx="4"/><rect class="bp-pin bp-pin--power" data-pin="1" x="768.0" y="293.0" width="8" height="8" rx="1"/><circle class="bp-pin bp-pin--uart" data-pin="2" cx="772.0" cy="313.8" r="4.0"/><circle class="bp-pin bp-pin--uart" data-pin="3" cx="772.0" cy="330.6" r="4.0"/><circle class="bp-pin bp-pin--debug" data-pin="4" cx="772.0" cy="347.4" r="4.0"/><circle class="bp-pin bp-pin--debug" data-pin="5" cx="772.0" cy="364.2" r="4.0"/><circle class="bp-pin bp-pin--gnd" data-pin="6" cx="772.0" cy="381.0" r="4.0"/><g class="bp-badge"><circle cx="810.0" cy="339.0" r="15"/><text x="810.0" y="345.0" text-anchor="middle">1</text></g></a>
<a class="pin-conn" href="#conn-02" data-conn="02" aria-label="2 PWM1 (ESC)"><title>2 · PWM1 (ESC)</title><rect class="bp-housing" x="765.0" y="415.0" width="55.0" height="133.0" rx="4"/><rect class="bp-pin bp-pin--power" data-pin="1" x="773.0" y="422.0" width="8" height="8" rx="1"/><circle class="bp-pin bp-pin--adc" data-pin="2" cx="777.0" cy="441.9" r="4.0"/><circle class="bp-pin bp-pin--eth" data-pin="3" cx="777.0" cy="457.7" r="4.0"/><circle class="bp-pin bp-pin--pwm" data-pin="4" cx="777.0" cy="473.6" r="4.0"/><circle class="bp-pin bp-pin--pwm" data-pin="5" cx="777.0" cy="489.4" r="4.0"/><circle class="bp-pin bp-pin--pwm" data-pin="6" cx="777.0" cy="505.3" r="4.0"/><circle class="bp-pin bp-pin--pwm" data-pin="7" cx="777.0" cy="521.1" r="4.0"/><circle class="bp-pin bp-pin--gnd" data-pin="8" cx="777.0" cy="537.0" r="4.0"/><g class="bp-badge"><circle cx="812.0" cy="481.0" r="15"/><text x="812.0" y="487.0" text-anchor="middle">2</text></g></a>
<a class="pin-conn" href="#conn-03" data-conn="03" aria-label="3 USB TYPE-C"><title>3 · USB TYPE-C</title><rect class="bp-metal" x="440.0" y="590.0" width="103.0" height="110.0" rx="10"/><rect class="bp-slot" x="458.0" y="610.0" width="67.0" height="10.0" rx="4"/><g class="bp-badge"><circle cx="492.0" cy="660.0" r="15"/><text x="492.0" y="666.0" text-anchor="middle">3</text></g></a>
</svg>
<figcaption>Top of the board · pad pin 1 in red</figcaption>
</figure>
</div>

<nav class="pin-index" aria-label="Connectors">
<a href="#conn-01" data-conn="01"><b>01</b> DEBUG</a>
<a href="#conn-02" data-conn="02"><b>02</b> PWM1 (ESC)</a>
<a href="#conn-03" data-conn="03"><b>03</b> USB TYPE-C</a>
</nav>

<div class="pin-sheets">
<section class="pin-sheet" id="conn-01" data-conn="01">
<p class="pin-sheet__eyebrow">01 · Top · 6 pin</p>
<div class="pin-sheet__head">
<p class="pin-sheet__title">DEBUG</p>
<div class="pin-strip" aria-hidden="true"><span class="pin-dot pin-dot--power pin-dot--one" data-pin="1" title="1 · FMU 3V3"></span><span class="pin-dot pin-dot--uart" data-pin="2" title="2 · TX"></span><span class="pin-dot pin-dot--uart" data-pin="3" title="3 · RX"></span><span class="pin-dot pin-dot--debug" data-pin="4" title="4 · SWDIO"></span><span class="pin-dot pin-dot--debug" data-pin="5" title="5 · SWCLK"></span><span class="pin-dot pin-dot--gnd" data-pin="6" title="6 · GND"></span></div>
</div>
<div class="pin-sheet__facts">
<div><span>Connector</span><b>6 pin</b></div>
<div><span>Interface</span><b>USART3 · SWD · SERIAL3</b></div>
</div>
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
<p class="pin-sheet__eyebrow">02 · Top · 8 pin</p>
<div class="pin-sheet__head">
<p class="pin-sheet__title">PWM1 (ESC)</p>
<div class="pin-strip" aria-hidden="true"><span class="pin-dot pin-dot--power pin-dot--one" data-pin="1" title="1 · VIN"></span><span class="pin-dot pin-dot--adc" data-pin="2" title="2 · I_BAT"></span><span class="pin-dot pin-dot--eth" data-pin="3" title="3 · RX (2)"></span><span class="pin-dot pin-dot--pwm" data-pin="4" title="4 · FMU_CH1"></span><span class="pin-dot pin-dot--pwm" data-pin="5" title="5 · FMU_CH2"></span><span class="pin-dot pin-dot--pwm" data-pin="6" title="6 · FMU_CH3"></span><span class="pin-dot pin-dot--pwm" data-pin="7" title="7 · FMU_CH4"></span><span class="pin-dot pin-dot--gnd" data-pin="8" title="8 · GND"></span></div>
</div>
<div class="pin-sheet__facts">
<div><span>Connector</span><b>8 pin</b></div>
<div><span>Interface</span><b>4in1 ESC · USART2 RX · SERIAL4</b></div>
</div>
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
<section class="pin-sheet" id="conn-03" data-conn="03">
<p class="pin-sheet__eyebrow">03 · Top</p>
<p class="pin-sheet__title">USB TYPE-C</p>
<div class="pin-sheet__facts">
<div><span>Connector</span><b>USB Type-C</b></div>
<div><span>Interface</span><b>FMU USB 2.0 (OTG1) · SERIAL0</b></div>
</div>
<p class="pin-sheet__note">Standard interface; no user wiring.</p>
</section>
</div>

</div>
