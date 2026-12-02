# Block Diagram

## **Power**

<div class="bd-viewer">
<svg class="bd-svg" viewBox="0 0 1060 246" role="img" aria-label="H7 FPV Pro power block diagram" xmlns="http://www.w3.org/2000/svg">
  <rect class="bd-box bd-box--power-port" x="30" y="67.0" width="176" height="44" rx="8"/>
  <text class="bd-title" x="118.0" y="86.5" text-anchor="middle">POWER</text>
  <text class="bd-sub" x="118.0" y="101.5" text-anchor="middle">Battery VIN · 12 V out</text>
  <path class="bd-wire bd-wire--power" d="M206.0 89.0 L250.0 89.0 L250.0 116.0 L280.0 116.0"/>
  <path class="bd-arrow bd-arrow--power" d="M280.0 116.0L272.0 119.5L272.0 112.5Z"/>
  <rect class="bd-box bd-box--power-port" x="30" y="121.0" width="176" height="44" rx="8"/>
  <text class="bd-title" x="118.0" y="140.5" text-anchor="middle">PWM1 (ESC)</text>
  <text class="bd-sub" x="118.0" y="155.5" text-anchor="middle">VIN · I_BAT sense</text>
  <path class="bd-wire bd-wire--power" d="M206.0 143.0 L250.0 143.0 L250.0 116.0 L280.0 116.0"/>
  <rect class="bd-box bd-box--power" x="280" y="80.0" width="200" height="72" rx="8"/>
  <text class="bd-title" x="380.0" y="99.5" text-anchor="middle">REGULATORS</text>
  <text class="bd-sub" x="380.0" y="114.5" text-anchor="middle">Onboard</text>
  <path class="bd-wire bd-wire--power" d="M480.0 116.0 L640.0 116.0"/>
  <text class="bd-wire-label bd-wire-label--power" x="560.0" y="106.0" text-anchor="middle">VIN</text>
  <circle class="bd-dot bd-dot--power" cx="640.0" cy="116.0" r="3"/>
  <path class="bd-wire bd-wire--power" d="M640.0 62.0 L640.0 170.0"/>
  <path class="bd-wire bd-wire--power" d="M640.0 62.0 L740.0 62.0"/>
  <path class="bd-arrow bd-arrow--power" d="M740.0 62.0L732.0 65.5L732.0 58.5Z"/>
  <rect class="bd-box bd-box--hub" x="740" y="40.0" width="280" height="44" rx="8"/>
  <text class="bd-title" x="880.0" y="59.5" text-anchor="middle">12V</text>
  <text class="bd-sub" x="880.0" y="74.5" text-anchor="middle">POWER, VIDEO IN</text>
  <path class="bd-wire bd-wire--power" d="M640.0 116.0 L740.0 116.0"/>
  <path class="bd-arrow bd-arrow--power" d="M740.0 116.0L732.0 119.5L732.0 112.5Z"/>
  <rect class="bd-box bd-box--hub" x="740" y="94.0" width="280" height="44" rx="8"/>
  <text class="bd-title" x="880.0" y="113.5" text-anchor="middle">5V</text>
  <text class="bd-sub" x="880.0" y="128.5" text-anchor="middle">Other connectors</text>
  <path class="bd-wire bd-wire--power" d="M640.0 170.0 L740.0 170.0"/>
  <path class="bd-arrow bd-arrow--power" d="M740.0 170.0L732.0 173.5L732.0 166.5Z"/>
  <rect class="bd-box bd-box--hub" x="740" y="148.0" width="280" height="44" rx="8"/>
  <text class="bd-title" x="880.0" y="167.5" text-anchor="middle">3.3V</text>
  <text class="bd-sub" x="880.0" y="182.5" text-anchor="middle">FMU and sensors</text>
  <path class="bd-wire bd-wire--power" d="M300 222 H324"/>
  <text class="bd-sub" x="332" y="226">Power</text>
  <rect class="bd-box bd-box--hub" x="450" y="215" width="24" height="14" rx="3"/>
  <text class="bd-sub" x="482" y="226">Unit / output</text>
</svg>
</div>

## **FMU**

<div class="bd-viewer">
<svg class="bd-svg" viewBox="0 0 1060 634" role="img" aria-label="H7 FPV Pro FMU block diagram" xmlns="http://www.w3.org/2000/svg">
  <rect class="bd-box bd-box--hub" x="400" y="40" width="260" height="530" rx="12"/>
  <text class="bd-tag" x="414" y="60">FMU</text>
  <text class="bd-title bd-title--hub" x="414" y="80">STM32H743</text>
  <text class="bd-sub" x="414" y="100">Flight controller with analog OSD</text>
  <rect class="bd-box bd-box--port" x="16" y="40" width="176" height="44" rx="8"/>
  <text class="bd-title" x="104.0" y="59.5" text-anchor="middle">PWM1 (ESC)</text>
  <text class="bd-sub" x="104.0" y="74.5" text-anchor="middle">8 Pin · FMU_CH1-4 · ESC RX</text>
  <path class="bd-wire bd-wire--data" d="M192.0 62.0 L300.0 62.0"/>
  <circle class="bd-dot bd-dot--data" cx="300.0" cy="62.0" r="3"/>
  <rect class="bd-box bd-box--port" x="16" y="94" width="176" height="44" rx="8"/>
  <text class="bd-title" x="104.0" y="113.5" text-anchor="middle">PWM2 OUT</text>
  <text class="bd-sub" x="104.0" y="128.5" text-anchor="middle">6 Pin · FMU_CH5-9</text>
  <path class="bd-wire bd-wire--data" d="M192.0 116.0 L300.0 116.0"/>
  <circle class="bd-dot bd-dot--data" cx="300.0" cy="116.0" r="3"/>
  <rect class="bd-box bd-box--port" x="16" y="148" width="176" height="44" rx="8"/>
  <text class="bd-title" x="104.0" y="167.5" text-anchor="middle">SBUS IN</text>
  <text class="bd-sub" x="104.0" y="182.5" text-anchor="middle">3 Pin · UART5 RX</text>
  <path class="bd-wire bd-wire--data" d="M192.0 170.0 L300.0 170.0"/>
  <circle class="bd-dot bd-dot--data" cx="300.0" cy="170.0" r="3"/>
  <rect class="bd-box bd-box--port" x="16" y="202" width="176" height="44" rx="8"/>
  <text class="bd-title" x="104.0" y="221.5" text-anchor="middle">TELEM1</text>
  <text class="bd-sub" x="104.0" y="236.5" text-anchor="middle">6 Pin · UART7 · RTS/CTS</text>
  <path class="bd-wire bd-wire--data" d="M192.0 224.0 L300.0 224.0"/>
  <circle class="bd-dot bd-dot--data" cx="300.0" cy="224.0" r="3"/>
  <rect class="bd-box bd-box--port" x="16" y="256" width="176" height="44" rx="8"/>
  <text class="bd-title" x="104.0" y="275.5" text-anchor="middle">GPS</text>
  <text class="bd-sub" x="104.0" y="290.5" text-anchor="middle">6 Pin · USART1</text>
  <path class="bd-wire bd-wire--data" d="M192.0 278.0 L300.0 278.0"/>
  <circle class="bd-dot bd-dot--data" cx="300.0" cy="278.0" r="3"/>
  <rect class="bd-box bd-box--port" x="16" y="310" width="176" height="44" rx="8"/>
  <text class="bd-title" x="104.0" y="329.5" text-anchor="middle">CAN</text>
  <text class="bd-sub" x="104.0" y="344.5" text-anchor="middle">4 Pin · CAN1</text>
  <path class="bd-wire bd-wire--data" d="M192.0 332.0 L300.0 332.0"/>
  <circle class="bd-dot bd-dot--data" cx="300.0" cy="332.0" r="3"/>
  <rect class="bd-box bd-box--port" x="16" y="364" width="176" height="44" rx="8"/>
  <text class="bd-title" x="104.0" y="383.5" text-anchor="middle">VIDEO IN</text>
  <text class="bd-sub" x="104.0" y="398.5" text-anchor="middle">3 Pin · camera</text>
  <path class="bd-wire bd-wire--data" d="M192.0 386.0 L300.0 386.0"/>
  <circle class="bd-dot bd-dot--data" cx="300.0" cy="386.0" r="3"/>
  <rect class="bd-box bd-box--port" x="16" y="418" width="176" height="44" rx="8"/>
  <text class="bd-title" x="104.0" y="437.5" text-anchor="middle">VIDEO OUT</text>
  <text class="bd-sub" x="104.0" y="452.5" text-anchor="middle">3 Pin · VTX</text>
  <path class="bd-wire bd-wire--data" d="M192.0 440.0 L300.0 440.0"/>
  <circle class="bd-dot bd-dot--data" cx="300.0" cy="440.0" r="3"/>
  <rect class="bd-box bd-box--port" x="16" y="472" width="176" height="44" rx="8"/>
  <text class="bd-title" x="104.0" y="491.5" text-anchor="middle">DEBUG</text>
  <text class="bd-sub" x="104.0" y="506.5" text-anchor="middle">6 Pin · USART3 · SWD</text>
  <path class="bd-wire bd-wire--data" d="M192.0 494.0 L300.0 494.0"/>
  <circle class="bd-dot bd-dot--data" cx="300.0" cy="494.0" r="3"/>
  <rect class="bd-box bd-box--port" x="16" y="526" width="176" height="44" rx="8"/>
  <text class="bd-title" x="104.0" y="545.5" text-anchor="middle">USB</text>
  <text class="bd-sub" x="104.0" y="560.5" text-anchor="middle">Type-C</text>
  <path class="bd-wire bd-wire--data" d="M192.0 548.0 L300.0 548.0"/>
  <circle class="bd-dot bd-dot--data" cx="300.0" cy="548.0" r="3"/>
  <path class="bd-wire bd-wire--data" d="M300.0 62.0 L300.0 548.0"/>
  <path class="bd-wire bd-wire--data" d="M300.0 305.0 L400.0 305.0"/>
  <path class="bd-arrow bd-arrow--data" d="M400.0 305.0L392.0 308.5L392.0 301.5Z"/>
  <rect class="bd-box bd-box--chip" x="868" y="40" width="176" height="44" rx="8"/>
  <text class="bd-title" x="956.0" y="59.5" text-anchor="middle">ICM-42688-P</text>
  <text class="bd-sub" x="956.0" y="74.5" text-anchor="middle">IMU · SPI1</text>
  <path class="bd-wire bd-wire--data" d="M868.0 62.0 L760.0 62.0"/>
  <circle class="bd-dot bd-dot--data" cx="760.0" cy="62.0" r="3"/>
  <rect class="bd-box bd-box--chip" x="868" y="94" width="176" height="44" rx="8"/>
  <text class="bd-title" x="956.0" y="113.5" text-anchor="middle">LSM6DSV16BX</text>
  <text class="bd-sub" x="956.0" y="128.5" text-anchor="middle">IMU · SPI2</text>
  <path class="bd-wire bd-wire--data" d="M868.0 116.0 L760.0 116.0"/>
  <circle class="bd-dot bd-dot--data" cx="760.0" cy="116.0" r="3"/>
  <rect class="bd-box bd-box--chip" x="868" y="148" width="176" height="44" rx="8"/>
  <text class="bd-title" x="956.0" y="167.5" text-anchor="middle">BMP581</text>
  <text class="bd-sub" x="956.0" y="182.5" text-anchor="middle">Barometer · I2C2</text>
  <path class="bd-wire bd-wire--data" d="M868.0 170.0 L760.0 170.0"/>
  <circle class="bd-dot bd-dot--data" cx="760.0" cy="170.0" r="3"/>
  <rect class="bd-box bd-box--chip" x="868" y="202" width="176" height="44" rx="8"/>
  <text class="bd-title" x="956.0" y="221.5" text-anchor="middle">IST8310</text>
  <text class="bd-sub" x="956.0" y="236.5" text-anchor="middle">Magnetometer · I2C1</text>
  <path class="bd-wire bd-wire--data" d="M868.0 224.0 L760.0 224.0"/>
  <circle class="bd-dot bd-dot--data" cx="760.0" cy="224.0" r="3"/>
  <rect class="bd-box bd-box--chip" x="868" y="256" width="176" height="44" rx="8"/>
  <text class="bd-title" x="956.0" y="275.5" text-anchor="middle">AT7456E</text>
  <text class="bd-sub" x="956.0" y="290.5" text-anchor="middle">Analog OSD · SPI2</text>
  <path class="bd-wire bd-wire--data" d="M868.0 278.0 L760.0 278.0"/>
  <circle class="bd-dot bd-dot--data" cx="760.0" cy="278.0" r="3"/>
  <rect class="bd-box bd-box--chip" x="868" y="310" width="176" height="44" rx="8"/>
  <text class="bd-title" x="956.0" y="329.5" text-anchor="middle">microSD</text>
  <text class="bd-sub" x="956.0" y="344.5" text-anchor="middle">SDMMC · logging</text>
  <path class="bd-wire bd-wire--data" d="M868.0 332.0 L760.0 332.0"/>
  <circle class="bd-dot bd-dot--data" cx="760.0" cy="332.0" r="3"/>
  <path class="bd-wire bd-wire--data" d="M760.0 62.0 L760.0 332.0"/>
  <path class="bd-wire bd-wire--data" d="M760.0 305.0 L660.0 305.0"/>
  <path class="bd-arrow bd-arrow--data" d="M660.0 305.0L668.0 308.5L668.0 301.5Z"/>
  <path class="bd-wire bd-wire--data" d="M300 610 H324"/>
  <text class="bd-sub" x="332" y="614">Data / signal</text>
  <rect class="bd-box bd-box--hub" x="450" y="603" width="24" height="14" rx="3"/>
  <text class="bd-sub" x="482" y="614">Unit</text>
  <rect class="bd-box bd-box--chip" x="600" y="603" width="24" height="14" rx="3"/>
  <text class="bd-sub" x="632" y="614">Onboard IC</text>
  <rect class="bd-box bd-box--port" x="750" y="603" width="24" height="14" rx="3"/>
  <text class="bd-sub" x="782" y="614">Connector</text>
</svg>
</div>
