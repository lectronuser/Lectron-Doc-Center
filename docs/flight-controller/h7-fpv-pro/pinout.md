# Pinout

Choose a connector with the buttons. Pin 1 is the first row of each table.

<div class="pin-explorer" markdown>

<div class="pin-views" markdown>

<figure markdown>

<div class="pin-hotspots" markdown>

![H7 FPV Pro connector pinouts](../../images/flight-controller/h7-fpv-pro/h7-fpv-pro-connectors.png){ .lc-drawing }

</div>

<figcaption>Connectors 1-10</figcaption>
</figure>

</div>

<nav class="pin-index" aria-label="Connectors">
<a href="#conn-01" data-conn="01"><b>01</b> CAN</a>
<a href="#conn-02" data-conn="02"><b>02</b> PWM2 OUT</a>
<a href="#conn-03" data-conn="03"><b>03</b> SBUS IN</a>
<a href="#conn-04" data-conn="04"><b>04</b> TELEM1</a>
<a href="#conn-05" data-conn="05"><b>05</b> GPS</a>
<a href="#conn-06" data-conn="06"><b>06</b> POWER</a>
<a href="#conn-07" data-conn="07"><b>07</b> PWM1 (ESC)</a>
<a href="#conn-08" data-conn="08"><b>08</b> VIDEO IN</a>
<a href="#conn-09" data-conn="09"><b>09</b> VIDEO OUT</a>
<a href="#conn-10" data-conn="10"><b>10</b> DEBUG</a>
</nav>

<div class="pin-legend"><span><i class="pin-dot pin-dot--power"></i>Power</span><span><i class="pin-dot pin-dot--gnd"></i>Ground</span><span><i class="pin-dot pin-dot--uart"></i>UART</span><span><i class="pin-dot pin-dot--i2c"></i>I2C</span><span><i class="pin-dot pin-dot--can"></i>CAN</span><span><i class="pin-dot pin-dot--pwm"></i>PWM</span><span><i class="pin-dot pin-dot--rc"></i>RC</span><span><i class="pin-dot pin-dot--gpio"></i>GPIO</span><span><i class="pin-dot pin-dot--spi"></i>SPI</span><span><i class="pin-dot pin-dot--debug"></i>Debug</span><span><i class="pin-dot pin-dot--eth"></i>Ethernet</span><span><i class="pin-dot pin-dot--adc"></i>Analog</span><span><i class="pin-dot pin-dot--one pin-dot--nc"></i>Pin 1</span></div>

<div class="pin-sheets">
<section class="pin-sheet" id="conn-01" data-conn="01">
<p class="pin-sheet__eyebrow">01 · Board · 4 pin</p>
<p class="pin-sheet__title">CAN</p>
<div class="pin-sheet__facts">
<div><span>Connector</span><b>4 pin</b></div>
<div><span>Interface</span><b>CAN1</b></div>
<div><span>Location</span><b>Board</b></div>
</div>
<div class="pin-strip" aria-hidden="true"><span class="pin-dot pin-dot--power pin-dot--one" data-pin="1" title="1 · 5V"></span><span class="pin-dot pin-dot--can" data-pin="2" title="2 · CAN-H"></span><span class="pin-dot pin-dot--can" data-pin="3" title="3 · CAN-L"></span><span class="pin-dot pin-dot--gnd" data-pin="4" title="4 · GND"></span></div>
<table class="pin-table">
<thead><tr><th>Pin</th><th>Signal</th><th>Type</th><th>Level</th><th>Description</th></tr></thead>
<tbody>
<tr data-pin="1"><td>1</td><td class="pin-sig">5V</td><td><span class="pin-type pin-type--power">Power</span></td><td class="pin-level">5 V</td><td>Peripheral 5V</td></tr>
<tr data-pin="2"><td>2</td><td class="pin-sig">CAN-H</td><td><span class="pin-type pin-type--can">CAN</span></td><td class="pin-level">CAN</td><td>CAN1 high</td></tr>
<tr data-pin="3"><td>3</td><td class="pin-sig">CAN-L</td><td><span class="pin-type pin-type--can">CAN</span></td><td class="pin-level">CAN</td><td>CAN1 low</td></tr>
<tr data-pin="4"><td>4</td><td class="pin-sig">GND</td><td><span class="pin-type pin-type--gnd">Ground</span></td><td class="pin-level">0 V</td><td>Ground</td></tr>
</tbody>
</table>
</section>
<section class="pin-sheet" id="conn-02" data-conn="02">
<p class="pin-sheet__eyebrow">02 · Board · 6 pin</p>
<p class="pin-sheet__title">PWM2 OUT</p>
<div class="pin-sheet__facts">
<div><span>Connector</span><b>6 pin</b></div>
<div><span>Interface</span><b>FMU_CH5-9</b></div>
<div><span>Location</span><b>Board</b></div>
</div>
<div class="pin-strip" aria-hidden="true"><span class="pin-dot pin-dot--pwm pin-dot--one" data-pin="1" title="1 · FMU_CH5"></span><span class="pin-dot pin-dot--pwm" data-pin="2" title="2 · FMU_CH6"></span><span class="pin-dot pin-dot--pwm" data-pin="3" title="3 · FMU_CH7"></span><span class="pin-dot pin-dot--pwm" data-pin="4" title="4 · FMU_CH8"></span><span class="pin-dot pin-dot--pwm" data-pin="5" title="5 · FMU_CH9"></span><span class="pin-dot pin-dot--gnd" data-pin="6" title="6 · GND"></span></div>
<table class="pin-table">
<thead><tr><th>Pin</th><th>Signal</th><th>Type</th><th>Level</th><th>Description</th></tr></thead>
<tbody>
<tr data-pin="1"><td>1</td><td class="pin-sig">FMU_CH5</td><td><span class="pin-type pin-type--pwm">PWM</span></td><td class="pin-level">3.3 V</td><td>Output 5 · SERVO5</td></tr>
<tr data-pin="2"><td>2</td><td class="pin-sig">FMU_CH6</td><td><span class="pin-type pin-type--pwm">PWM</span></td><td class="pin-level">3.3 V</td><td>Output 6 · SERVO6</td></tr>
<tr data-pin="3"><td>3</td><td class="pin-sig">FMU_CH7</td><td><span class="pin-type pin-type--pwm">PWM</span></td><td class="pin-level">3.3 V</td><td>Output 7 · SERVO7</td></tr>
<tr data-pin="4"><td>4</td><td class="pin-sig">FMU_CH8</td><td><span class="pin-type pin-type--pwm">PWM</span></td><td class="pin-level">3.3 V</td><td>Output 8 · SERVO8</td></tr>
<tr data-pin="5"><td>5</td><td class="pin-sig">FMU_CH9</td><td><span class="pin-type pin-type--pwm">PWM</span></td><td class="pin-level">3.3 V</td><td>Output 9 · SERVO9</td></tr>
<tr data-pin="6"><td>6</td><td class="pin-sig">GND</td><td><span class="pin-type pin-type--gnd">Ground</span></td><td class="pin-level">0 V</td><td>Ground</td></tr>
</tbody>
</table>
</section>
<section class="pin-sheet" id="conn-03" data-conn="03">
<p class="pin-sheet__eyebrow">03 · Board · 3 pin</p>
<p class="pin-sheet__title">SBUS IN</p>
<div class="pin-sheet__facts">
<div><span>Connector</span><b>3 pin</b></div>
<div><span>Interface</span><b>UART5 RX · SERIAL2</b></div>
<div><span>Location</span><b>Board</b></div>
</div>
<div class="pin-strip" aria-hidden="true"><span class="pin-dot pin-dot--power pin-dot--one" data-pin="1" title="1 · 5V"></span><span class="pin-dot pin-dot--rc" data-pin="2" title="2 · RC IN"></span><span class="pin-dot pin-dot--gnd" data-pin="3" title="3 · GND"></span></div>
<table class="pin-table">
<thead><tr><th>Pin</th><th>Signal</th><th>Type</th><th>Level</th><th>Description</th></tr></thead>
<tbody>
<tr data-pin="1"><td>1</td><td class="pin-sig">5V</td><td><span class="pin-type pin-type--power">Power</span></td><td class="pin-level">5 V</td><td>Peripheral 5V</td></tr>
<tr data-pin="2"><td>2</td><td class="pin-sig">RC IN</td><td><span class="pin-type pin-type--rc">RC</span></td><td class="pin-level">3.3 V</td><td>Serial RC input (UART5 RX)</td></tr>
<tr data-pin="3"><td>3</td><td class="pin-sig">GND</td><td><span class="pin-type pin-type--gnd">Ground</span></td><td class="pin-level">0 V</td><td>Ground</td></tr>
</tbody>
</table>
</section>
<section class="pin-sheet" id="conn-04" data-conn="04">
<p class="pin-sheet__eyebrow">04 · Board · 6 pin</p>
<p class="pin-sheet__title">TELEM1</p>
<div class="pin-sheet__facts">
<div><span>Connector</span><b>6 pin</b></div>
<div><span>Interface</span><b>UART7 · SERIAL1</b></div>
<div><span>Location</span><b>Board</b></div>
</div>
<div class="pin-strip" aria-hidden="true"><span class="pin-dot pin-dot--power pin-dot--one" data-pin="1" title="1 · 5V"></span><span class="pin-dot pin-dot--uart" data-pin="2" title="2 · TX"></span><span class="pin-dot pin-dot--uart" data-pin="3" title="3 · RX"></span><span class="pin-dot pin-dot--uart" data-pin="4" title="4 · CTS"></span><span class="pin-dot pin-dot--uart" data-pin="5" title="5 · RTS"></span><span class="pin-dot pin-dot--gnd" data-pin="6" title="6 · GND"></span></div>
<table class="pin-table">
<thead><tr><th>Pin</th><th>Signal</th><th>Type</th><th>Level</th><th>Description</th></tr></thead>
<tbody>
<tr data-pin="1"><td>1</td><td class="pin-sig">5V</td><td><span class="pin-type pin-type--power">Power</span></td><td class="pin-level">5 V</td><td>Peripheral 5V</td></tr>
<tr data-pin="2"><td>2</td><td class="pin-sig">TX</td><td><span class="pin-type pin-type--uart">UART</span></td><td class="pin-level">3.3 V</td><td>UART7 TX</td></tr>
<tr data-pin="3"><td>3</td><td class="pin-sig">RX</td><td><span class="pin-type pin-type--uart">UART</span></td><td class="pin-level">3.3 V</td><td>UART7 RX</td></tr>
<tr data-pin="4"><td>4</td><td class="pin-sig">CTS</td><td><span class="pin-type pin-type--uart">UART</span></td><td class="pin-level">3.3 V</td><td>UART7 CTS</td></tr>
<tr data-pin="5"><td>5</td><td class="pin-sig">RTS</td><td><span class="pin-type pin-type--uart">UART</span></td><td class="pin-level">3.3 V</td><td>UART7 RTS</td></tr>
<tr data-pin="6"><td>6</td><td class="pin-sig">GND</td><td><span class="pin-type pin-type--gnd">Ground</span></td><td class="pin-level">0 V</td><td>Ground</td></tr>
</tbody>
</table>
</section>
<section class="pin-sheet" id="conn-05" data-conn="05">
<p class="pin-sheet__eyebrow">05 · Board · 6 pin</p>
<p class="pin-sheet__title">GPS</p>
<div class="pin-sheet__facts">
<div><span>Connector</span><b>6 pin</b></div>
<div><span>Interface</span><b>USART1 · SERIAL3</b></div>
<div><span>Location</span><b>Board</b></div>
</div>
<div class="pin-strip" aria-hidden="true"><span class="pin-dot pin-dot--power pin-dot--one" data-pin="1" title="1 · 5V"></span><span class="pin-dot pin-dot--uart" data-pin="2" title="2 · TX"></span><span class="pin-dot pin-dot--uart" data-pin="3" title="3 · RX"></span><span class="pin-dot pin-dot--i2c" data-pin="4" title="4 · SCL"></span><span class="pin-dot pin-dot--i2c" data-pin="5" title="5 · SDA"></span><span class="pin-dot pin-dot--gnd" data-pin="6" title="6 · GND"></span></div>
<table class="pin-table">
<thead><tr><th>Pin</th><th>Signal</th><th>Type</th><th>Level</th><th>Description</th></tr></thead>
<tbody>
<tr data-pin="1"><td>1</td><td class="pin-sig">5V</td><td><span class="pin-type pin-type--power">Power</span></td><td class="pin-level">5 V</td><td>Peripheral 5V</td></tr>
<tr data-pin="2"><td>2</td><td class="pin-sig">TX</td><td><span class="pin-type pin-type--uart">UART</span></td><td class="pin-level">3.3 V</td><td>USART1 TX</td></tr>
<tr data-pin="3"><td>3</td><td class="pin-sig">RX</td><td><span class="pin-type pin-type--uart">UART</span></td><td class="pin-level">3.3 V</td><td>USART1 RX</td></tr>
<tr data-pin="4"><td>4</td><td class="pin-sig">SCL</td><td><span class="pin-type pin-type--i2c">I2C</span></td><td class="pin-level">3.3 V</td><td>I2C SCL</td></tr>
<tr data-pin="5"><td>5</td><td class="pin-sig">SDA</td><td><span class="pin-type pin-type--i2c">I2C</span></td><td class="pin-level">3.3 V</td><td>I2C SDA</td></tr>
<tr data-pin="6"><td>6</td><td class="pin-sig">GND</td><td><span class="pin-type pin-type--gnd">Ground</span></td><td class="pin-level">0 V</td><td>Ground</td></tr>
</tbody>
</table>
<p class="pin-sheet__note">SCL and SDA are not connected to the flight controller; use a DroneCAN compass on the CAN port.</p>
</section>
<section class="pin-sheet" id="conn-06" data-conn="06">
<p class="pin-sheet__eyebrow">06 · Board · 3 pin</p>
<p class="pin-sheet__title">POWER</p>
<div class="pin-sheet__facts">
<div><span>Connector</span><b>3 pin</b></div>
<div><span>Interface</span><b>Battery and 12 V</b></div>
<div><span>Location</span><b>Board</b></div>
</div>
<div class="pin-strip" aria-hidden="true"><span class="pin-dot pin-dot--power pin-dot--one" data-pin="1" title="1 · 12V"></span><span class="pin-dot pin-dot--power" data-pin="2" title="2 · VIN"></span><span class="pin-dot pin-dot--gnd" data-pin="3" title="3 · GND"></span></div>
<table class="pin-table">
<thead><tr><th>Pin</th><th>Signal</th><th>Type</th><th>Level</th><th>Description</th></tr></thead>
<tbody>
<tr data-pin="1"><td>1</td><td class="pin-sig">12V</td><td><span class="pin-type pin-type--power">Power</span></td><td class="pin-level">12 V</td><td>12 V output</td></tr>
<tr data-pin="2"><td>2</td><td class="pin-sig">VIN</td><td><span class="pin-type pin-type--power">Power</span></td><td class="pin-level">Battery</td><td>Battery voltage</td></tr>
<tr data-pin="3"><td>3</td><td class="pin-sig">GND</td><td><span class="pin-type pin-type--gnd">Ground</span></td><td class="pin-level">0 V</td><td>Ground</td></tr>
</tbody>
</table>
</section>
<section class="pin-sheet" id="conn-07" data-conn="07">
<p class="pin-sheet__eyebrow">07 · Board · 8 pin</p>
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
<section class="pin-sheet" id="conn-08" data-conn="08">
<p class="pin-sheet__eyebrow">08 · Board · 3 pin</p>
<p class="pin-sheet__title">VIDEO IN</p>
<div class="pin-sheet__facts">
<div><span>Connector</span><b>3 pin</b></div>
<div><span>Interface</span><b>Analog camera</b></div>
<div><span>Location</span><b>Board</b></div>
</div>
<div class="pin-strip" aria-hidden="true"><span class="pin-dot pin-dot--power pin-dot--one" data-pin="1" title="1 · 12V"></span><span class="pin-dot pin-dot--gnd" data-pin="2" title="2 · GND"></span><span class="pin-dot pin-dot--adc" data-pin="3" title="3 · VIDEO IN"></span></div>
<table class="pin-table">
<thead><tr><th>Pin</th><th>Signal</th><th>Type</th><th>Level</th><th>Description</th></tr></thead>
<tbody>
<tr data-pin="1"><td>1</td><td class="pin-sig">12V</td><td><span class="pin-type pin-type--power">Power</span></td><td class="pin-level">12 V</td><td>Camera power</td></tr>
<tr data-pin="2"><td>2</td><td class="pin-sig">GND</td><td><span class="pin-type pin-type--gnd">Ground</span></td><td class="pin-level">0 V</td><td>Ground</td></tr>
<tr data-pin="3"><td>3</td><td class="pin-sig">VIDEO IN</td><td><span class="pin-type pin-type--adc">Analog</span></td><td class="pin-level">Analog video</td><td>Camera video</td></tr>
</tbody>
</table>
</section>
<section class="pin-sheet" id="conn-09" data-conn="09">
<p class="pin-sheet__eyebrow">09 · Board · 3 pin</p>
<p class="pin-sheet__title">VIDEO OUT</p>
<div class="pin-sheet__facts">
<div><span>Connector</span><b>3 pin</b></div>
<div><span>Interface</span><b>Analog VTX</b></div>
<div><span>Location</span><b>Board</b></div>
</div>
<div class="pin-strip" aria-hidden="true"><span class="pin-dot pin-dot--power pin-dot--one" data-pin="1" title="1 · 5V"></span><span class="pin-dot pin-dot--gnd" data-pin="2" title="2 · GND"></span><span class="pin-dot pin-dot--adc" data-pin="3" title="3 · VIDEO OUT"></span></div>
<table class="pin-table">
<thead><tr><th>Pin</th><th>Signal</th><th>Type</th><th>Level</th><th>Description</th></tr></thead>
<tbody>
<tr data-pin="1"><td>1</td><td class="pin-sig">5V</td><td><span class="pin-type pin-type--power">Power</span></td><td class="pin-level">5 V</td><td>VTX power</td></tr>
<tr data-pin="2"><td>2</td><td class="pin-sig">GND</td><td><span class="pin-type pin-type--gnd">Ground</span></td><td class="pin-level">0 V</td><td>Ground</td></tr>
<tr data-pin="3"><td>3</td><td class="pin-sig">VIDEO OUT</td><td><span class="pin-type pin-type--adc">Analog</span></td><td class="pin-level">Analog video</td><td>Video with OSD</td></tr>
</tbody>
</table>
</section>
<section class="pin-sheet" id="conn-10" data-conn="10">
<p class="pin-sheet__eyebrow">10 · Board · 6 pin</p>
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
</div>

</div>
