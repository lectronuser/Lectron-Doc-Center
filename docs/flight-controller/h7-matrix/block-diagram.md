# Block Diagram

## **Power**

<div class="bd-viewer">
<svg class="bd-svg" viewBox="0 0 1060 192" role="img" aria-label="H7 Matrix power block diagram" xmlns="http://www.w3.org/2000/svg">
  <rect class="bd-box bd-box--power-port" x="30" y="67.0" width="176" height="44" rx="8"/>
  <text class="bd-title" x="118.0" y="86.5" text-anchor="middle">POWER IN</text>
  <text class="bd-sub" x="118.0" y="101.5" text-anchor="middle">5 V - 5.5 V · I2C1 (INA238)</text>
  <path class="bd-wire bd-wire--power" d="M206.0 89.0 L250.0 89.0 L250.0 89.0 L280.0 89.0"/>
  <path class="bd-arrow bd-arrow--power" d="M280.0 89.0L272.0 92.5L272.0 85.5Z"/>
  <rect class="bd-box bd-box--power" x="280" y="53.0" width="200" height="72" rx="8"/>
  <text class="bd-title" x="380.0" y="72.5" text-anchor="middle">5V RAIL</text>
  <text class="bd-sub" x="380.0" y="87.5" text-anchor="middle">Board supply</text>
  <path class="bd-wire bd-wire--power" d="M480.0 89.0 L640.0 89.0"/>
  <text class="bd-wire-label bd-wire-label--power" x="560.0" y="79.0" text-anchor="middle">5 V</text>
  <circle class="bd-dot bd-dot--power" cx="640.0" cy="89.0" r="3"/>
  <path class="bd-wire bd-wire--power" d="M640.0 62.0 L640.0 116.0"/>
  <path class="bd-wire bd-wire--power" d="M640.0 62.0 L740.0 62.0"/>
  <path class="bd-arrow bd-arrow--power" d="M740.0 62.0L732.0 65.5L732.0 58.5Z"/>
  <rect class="bd-box bd-box--hub" x="740" y="40.0" width="280" height="44" rx="8"/>
  <text class="bd-title" x="880.0" y="59.5" text-anchor="middle">FMU</text>
  <text class="bd-sub" x="880.0" y="74.5" text-anchor="middle">STM32H753 + sensors</text>
  <path class="bd-wire bd-wire--power" d="M640.0 116.0 L740.0 116.0"/>
  <path class="bd-arrow bd-arrow--power" d="M740.0 116.0L732.0 119.5L732.0 112.5Z"/>
  <rect class="bd-box bd-box--hub" x="740" y="94.0" width="280" height="44" rx="8"/>
  <text class="bd-title" x="880.0" y="113.5" text-anchor="middle">PERIPHERAL 5V</text>
  <text class="bd-sub" x="880.0" y="128.5" text-anchor="middle">Connector outputs</text>
  <path class="bd-wire bd-wire--power" d="M300 168 H324"/>
  <text class="bd-sub" x="332" y="172">Power</text>
  <rect class="bd-box bd-box--hub" x="450" y="161" width="24" height="14" rx="3"/>
  <text class="bd-sub" x="482" y="172">Unit / output</text>
</svg>
</div>

## **FMU**

<div class="bd-viewer">
<svg class="bd-svg" viewBox="0 0 1060 796" role="img" aria-label="H7 Matrix FMU block diagram" xmlns="http://www.w3.org/2000/svg">
  <rect class="bd-box bd-box--hub" x="400" y="40" width="260" height="692" rx="12"/>
  <text class="bd-tag" x="414" y="60">FMU</text>
  <text class="bd-title bd-title--hub" x="414" y="80">STM32H753</text>
  <text class="bd-sub" x="414" y="100">Flight management unit</text>
  <rect class="bd-box bd-box--port" x="16" y="40" width="176" height="44" rx="8"/>
  <text class="bd-title" x="104.0" y="59.5" text-anchor="middle">TELEM1</text>
  <text class="bd-sub" x="104.0" y="74.5" text-anchor="middle">6 Pin · UART7</text>
  <path class="bd-wire bd-wire--data" d="M192.0 62.0 L300.0 62.0"/>
  <circle class="bd-dot bd-dot--data" cx="300.0" cy="62.0" r="3"/>
  <rect class="bd-box bd-box--port" x="16" y="94" width="176" height="44" rx="8"/>
  <text class="bd-title" x="104.0" y="113.5" text-anchor="middle">TELEM2</text>
  <text class="bd-sub" x="104.0" y="128.5" text-anchor="middle">6 Pin · UART5</text>
  <path class="bd-wire bd-wire--data" d="M192.0 116.0 L300.0 116.0"/>
  <circle class="bd-dot bd-dot--data" cx="300.0" cy="116.0" r="3"/>
  <rect class="bd-box bd-box--port" x="16" y="148" width="176" height="44" rx="8"/>
  <text class="bd-title" x="104.0" y="167.5" text-anchor="middle">GPS1</text>
  <text class="bd-sub" x="104.0" y="182.5" text-anchor="middle">10 Pin · USART1 · I2C1</text>
  <path class="bd-wire bd-wire--data" d="M192.0 170.0 L300.0 170.0"/>
  <circle class="bd-dot bd-dot--data" cx="300.0" cy="170.0" r="3"/>
  <rect class="bd-box bd-box--port" x="16" y="202" width="176" height="44" rx="8"/>
  <text class="bd-title" x="104.0" y="221.5" text-anchor="middle">GPS2</text>
  <text class="bd-sub" x="104.0" y="236.5" text-anchor="middle">6 Pin · UART8 · I2C2</text>
  <path class="bd-wire bd-wire--data" d="M192.0 224.0 L300.0 224.0"/>
  <circle class="bd-dot bd-dot--data" cx="300.0" cy="224.0" r="3"/>
  <rect class="bd-box bd-box--port" x="16" y="256" width="176" height="44" rx="8"/>
  <text class="bd-title" x="104.0" y="275.5" text-anchor="middle">UART4</text>
  <text class="bd-sub" x="104.0" y="290.5" text-anchor="middle">6 Pin · UART4 · I2C3</text>
  <path class="bd-wire bd-wire--data" d="M192.0 278.0 L300.0 278.0"/>
  <circle class="bd-dot bd-dot--data" cx="300.0" cy="278.0" r="3"/>
  <rect class="bd-box bd-box--port" x="16" y="310" width="176" height="44" rx="8"/>
  <text class="bd-title" x="104.0" y="329.5" text-anchor="middle">I2C2</text>
  <text class="bd-sub" x="104.0" y="344.5" text-anchor="middle">4 Pin · JST-GH</text>
  <path class="bd-wire bd-wire--data" d="M192.0 332.0 L300.0 332.0"/>
  <circle class="bd-dot bd-dot--data" cx="300.0" cy="332.0" r="3"/>
  <rect class="bd-box bd-box--port" x="16" y="364" width="176" height="44" rx="8"/>
  <text class="bd-title" x="104.0" y="383.5" text-anchor="middle">SBUS RC</text>
  <text class="bd-sub" x="104.0" y="398.5" text-anchor="middle">3 Pin · timer input</text>
  <path class="bd-wire bd-wire--data" d="M192.0 386.0 L300.0 386.0"/>
  <circle class="bd-dot bd-dot--data" cx="300.0" cy="386.0" r="3"/>
  <rect class="bd-box bd-box--port" x="16" y="418" width="176" height="44" rx="8"/>
  <text class="bd-title" x="104.0" y="437.5" text-anchor="middle">CAN 1A / 1B</text>
  <text class="bd-sub" x="104.0" y="452.5" text-anchor="middle">4 Pin · CAN1</text>
  <path class="bd-wire bd-wire--data" d="M192.0 440.0 L300.0 440.0"/>
  <circle class="bd-dot bd-dot--data" cx="300.0" cy="440.0" r="3"/>
  <rect class="bd-box bd-box--port" x="16" y="472" width="176" height="44" rx="8"/>
  <text class="bd-title" x="104.0" y="491.5" text-anchor="middle">CAN 2</text>
  <text class="bd-sub" x="104.0" y="506.5" text-anchor="middle">4 Pin · CAN2</text>
  <path class="bd-wire bd-wire--data" d="M192.0 494.0 L300.0 494.0"/>
  <circle class="bd-dot bd-dot--data" cx="300.0" cy="494.0" r="3"/>
  <rect class="bd-box bd-box--port" x="16" y="526" width="176" height="44" rx="8"/>
  <text class="bd-title" x="104.0" y="545.5" text-anchor="middle">ETH</text>
  <text class="bd-sub" x="104.0" y="560.5" text-anchor="middle">4 Pin · 10/100 Mbps</text>
  <path class="bd-wire bd-wire--data" d="M192.0 548.0 L300.0 548.0"/>
  <circle class="bd-dot bd-dot--data" cx="300.0" cy="548.0" r="3"/>
  <rect class="bd-box bd-box--port" x="16" y="580" width="176" height="44" rx="8"/>
  <text class="bd-title" x="104.0" y="599.5" text-anchor="middle">DEBUG</text>
  <text class="bd-sub" x="104.0" y="614.5" text-anchor="middle">6 Pin · USART3 · SWD</text>
  <path class="bd-wire bd-wire--data" d="M192.0 602.0 L300.0 602.0"/>
  <circle class="bd-dot bd-dot--data" cx="300.0" cy="602.0" r="3"/>
  <rect class="bd-box bd-box--port" x="16" y="634" width="176" height="44" rx="8"/>
  <text class="bd-title" x="104.0" y="653.5" text-anchor="middle">M1-M14 PWM</text>
  <text class="bd-sub" x="104.0" y="668.5" text-anchor="middle">2.54 mm header</text>
  <path class="bd-wire bd-wire--data" d="M192.0 656.0 L300.0 656.0"/>
  <circle class="bd-dot bd-dot--data" cx="300.0" cy="656.0" r="3"/>
  <rect class="bd-box bd-box--port" x="16" y="688" width="176" height="44" rx="8"/>
  <text class="bd-title" x="104.0" y="707.5" text-anchor="middle">USB</text>
  <text class="bd-sub" x="104.0" y="722.5" text-anchor="middle">Type-C</text>
  <path class="bd-wire bd-wire--data" d="M192.0 710.0 L300.0 710.0"/>
  <circle class="bd-dot bd-dot--data" cx="300.0" cy="710.0" r="3"/>
  <path class="bd-wire bd-wire--data" d="M300.0 62.0 L300.0 710.0"/>
  <path class="bd-wire bd-wire--data" d="M300.0 386.0 L400.0 386.0"/>
  <path class="bd-arrow bd-arrow--data" d="M400.0 386.0L392.0 389.5L392.0 382.5Z"/>
  <rect class="bd-box bd-box--chip" x="868" y="40" width="176" height="44" rx="8"/>
  <text class="bd-title" x="956.0" y="59.5" text-anchor="middle">ICM-45686</text>
  <text class="bd-sub" x="956.0" y="74.5" text-anchor="middle">IMU · SPI1</text>
  <path class="bd-wire bd-wire--data" d="M868.0 62.0 L760.0 62.0"/>
  <circle class="bd-dot bd-dot--data" cx="760.0" cy="62.0" r="3"/>
  <rect class="bd-box bd-box--chip" x="868" y="94" width="176" height="44" rx="8"/>
  <text class="bd-title" x="956.0" y="113.5" text-anchor="middle">ICM-42688-P</text>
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
  <text class="bd-sub" x="956.0" y="236.5" text-anchor="middle">Magnetometer · I2C4</text>
  <path class="bd-wire bd-wire--data" d="M868.0 224.0 L760.0 224.0"/>
  <circle class="bd-dot bd-dot--data" cx="760.0" cy="224.0" r="3"/>
  <rect class="bd-box bd-box--chip" x="868" y="256" width="176" height="44" rx="8"/>
  <text class="bd-title" x="956.0" y="275.5" text-anchor="middle">FM25V02A</text>
  <text class="bd-sub" x="956.0" y="290.5" text-anchor="middle">FRAM · SPI5</text>
  <path class="bd-wire bd-wire--data" d="M868.0 278.0 L760.0 278.0"/>
  <circle class="bd-dot bd-dot--data" cx="760.0" cy="278.0" r="3"/>
  <rect class="bd-box bd-box--chip" x="868" y="310" width="176" height="44" rx="8"/>
  <text class="bd-title" x="956.0" y="329.5" text-anchor="middle">AT24C02D</text>
  <text class="bd-sub" x="956.0" y="344.5" text-anchor="middle">EEPROM · I2C3</text>
  <path class="bd-wire bd-wire--data" d="M868.0 332.0 L760.0 332.0"/>
  <circle class="bd-dot bd-dot--data" cx="760.0" cy="332.0" r="3"/>
  <rect class="bd-box bd-box--chip" x="868" y="364" width="176" height="44" rx="8"/>
  <text class="bd-title" x="956.0" y="383.5" text-anchor="middle">LAN8742A</text>
  <text class="bd-sub" x="956.0" y="398.5" text-anchor="middle">Ethernet PHY</text>
  <path class="bd-wire bd-wire--data" d="M868.0 386.0 L760.0 386.0"/>
  <circle class="bd-dot bd-dot--data" cx="760.0" cy="386.0" r="3"/>
  <rect class="bd-box bd-box--chip" x="868" y="418" width="176" height="44" rx="8"/>
  <text class="bd-title" x="956.0" y="437.5" text-anchor="middle">microSD</text>
  <text class="bd-sub" x="956.0" y="452.5" text-anchor="middle">SDMMC · logging</text>
  <path class="bd-wire bd-wire--data" d="M868.0 440.0 L760.0 440.0"/>
  <circle class="bd-dot bd-dot--data" cx="760.0" cy="440.0" r="3"/>
  <path class="bd-wire bd-wire--data" d="M760.0 62.0 L760.0 440.0"/>
  <path class="bd-wire bd-wire--data" d="M760.0 386.0 L660.0 386.0"/>
  <path class="bd-arrow bd-arrow--data" d="M660.0 386.0L668.0 389.5L668.0 382.5Z"/>
  <path class="bd-wire bd-wire--data" d="M300 772 H324"/>
  <text class="bd-sub" x="332" y="776">Data / signal</text>
  <rect class="bd-box bd-box--hub" x="450" y="765" width="24" height="14" rx="3"/>
  <text class="bd-sub" x="482" y="776">Unit</text>
  <rect class="bd-box bd-box--chip" x="600" y="765" width="24" height="14" rx="3"/>
  <text class="bd-sub" x="632" y="776">Onboard IC</text>
  <rect class="bd-box bd-box--port" x="750" y="765" width="24" height="14" rx="3"/>
  <text class="bd-sub" x="782" y="776">Connector</text>
</svg>
</div>
