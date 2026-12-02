# Block Diagram

## **Power**

<div class="bd-viewer">
<svg class="bd-svg" viewBox="0 0 1060 246" role="img" aria-label="H7 Core power block diagram" xmlns="http://www.w3.org/2000/svg">
  <rect class="bd-box bd-box--power-port" x="30" y="67.0" width="176" height="44" rx="8"/>
  <text class="bd-title" x="118.0" y="86.5" text-anchor="middle">POWER A</text>
  <text class="bd-sub" x="118.0" y="101.5" text-anchor="middle">5 V · I2C1 power module</text>
  <path class="bd-wire bd-wire--power" d="M206.0 89.0 L250.0 89.0 L250.0 116.0 L280.0 116.0"/>
  <path class="bd-arrow bd-arrow--power" d="M280.0 116.0L272.0 119.5L272.0 112.5Z"/>
  <rect class="bd-box bd-box--power-port" x="30" y="121.0" width="176" height="44" rx="8"/>
  <text class="bd-title" x="118.0" y="140.5" text-anchor="middle">POWER B</text>
  <text class="bd-sub" x="118.0" y="155.5" text-anchor="middle">5 V · I2C2 power module</text>
  <path class="bd-wire bd-wire--power" d="M206.0 143.0 L250.0 143.0 L250.0 116.0 L280.0 116.0"/>
  <rect class="bd-box bd-box--power" x="280" y="80.0" width="200" height="72" rx="8"/>
  <text class="bd-title" x="380.0" y="99.5" text-anchor="middle">5V RAIL</text>
  <text class="bd-sub" x="380.0" y="114.5" text-anchor="middle">Carrier board</text>
  <path class="bd-wire bd-wire--power" d="M480.0 116.0 L640.0 116.0"/>
  <text class="bd-wire-label bd-wire-label--power" x="560.0" y="106.0" text-anchor="middle">5 V</text>
  <circle class="bd-dot bd-dot--power" cx="640.0" cy="116.0" r="3"/>
  <path class="bd-wire bd-wire--power" d="M640.0 62.0 L640.0 170.0"/>
  <path class="bd-wire bd-wire--power" d="M640.0 62.0 L740.0 62.0"/>
  <path class="bd-arrow bd-arrow--power" d="M740.0 62.0L732.0 65.5L732.0 58.5Z"/>
  <rect class="bd-box bd-box--hub" x="740" y="40.0" width="280" height="44" rx="8"/>
  <text class="bd-title" x="880.0" y="59.5" text-anchor="middle">FMU MODULE</text>
  <text class="bd-sub" x="880.0" y="74.5" text-anchor="middle">STM32H753 + sensors</text>
  <path class="bd-wire bd-wire--power" d="M640.0 116.0 L740.0 116.0"/>
  <path class="bd-arrow bd-arrow--power" d="M740.0 116.0L732.0 119.5L732.0 112.5Z"/>
  <rect class="bd-box bd-box--hub" x="740" y="94.0" width="280" height="44" rx="8"/>
  <text class="bd-title" x="880.0" y="113.5" text-anchor="middle">IO CO-PROCESSOR</text>
  <text class="bd-sub" x="880.0" y="128.5" text-anchor="middle">STM32F103</text>
  <path class="bd-wire bd-wire--power" d="M640.0 170.0 L740.0 170.0"/>
  <path class="bd-arrow bd-arrow--power" d="M740.0 170.0L732.0 173.5L732.0 166.5Z"/>
  <rect class="bd-box bd-box--hub" x="740" y="148.0" width="280" height="44" rx="8"/>
  <text class="bd-title" x="880.0" y="167.5" text-anchor="middle">PERIPHERAL 5V</text>
  <text class="bd-sub" x="880.0" y="182.5" text-anchor="middle">Connector outputs · 1.5 A total</text>
  <path class="bd-wire bd-wire--power" d="M300 222 H324"/>
  <text class="bd-sub" x="332" y="226">Power</text>
  <rect class="bd-box bd-box--hub" x="450" y="215" width="24" height="14" rx="3"/>
  <text class="bd-sub" x="482" y="226">Unit / output</text>
</svg>
</div>

## **FMU**

<div class="bd-viewer">
<svg class="bd-svg" viewBox="0 0 1060 1220" role="img" aria-label="H7 Core FMU block diagram" xmlns="http://www.w3.org/2000/svg">
  <rect class="bd-box bd-box--hub" x="400" y="40" width="260" height="854" rx="12"/>
  <text class="bd-tag" x="414" y="60">FMU MODULE</text>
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
  <text class="bd-title" x="104.0" y="167.5" text-anchor="middle">TELEM3</text>
  <text class="bd-sub" x="104.0" y="182.5" text-anchor="middle">6 Pin · USART2</text>
  <path class="bd-wire bd-wire--data" d="M192.0 170.0 L300.0 170.0"/>
  <circle class="bd-dot bd-dot--data" cx="300.0" cy="170.0" r="3"/>
  <rect class="bd-box bd-box--port" x="16" y="202" width="176" height="44" rx="8"/>
  <text class="bd-title" x="104.0" y="221.5" text-anchor="middle">GPS1</text>
  <text class="bd-sub" x="104.0" y="236.5" text-anchor="middle">10 Pin · USART1 · I2C1</text>
  <path class="bd-wire bd-wire--data" d="M192.0 224.0 L300.0 224.0"/>
  <circle class="bd-dot bd-dot--data" cx="300.0" cy="224.0" r="3"/>
  <rect class="bd-box bd-box--port" x="16" y="256" width="176" height="44" rx="8"/>
  <text class="bd-title" x="104.0" y="275.5" text-anchor="middle">GPS2</text>
  <text class="bd-sub" x="104.0" y="290.5" text-anchor="middle">6 Pin · UART8 · I2C2</text>
  <path class="bd-wire bd-wire--data" d="M192.0 278.0 L300.0 278.0"/>
  <circle class="bd-dot bd-dot--data" cx="300.0" cy="278.0" r="3"/>
  <rect class="bd-box bd-box--port" x="16" y="310" width="176" height="44" rx="8"/>
  <text class="bd-title" x="104.0" y="329.5" text-anchor="middle">UART4</text>
  <text class="bd-sub" x="104.0" y="344.5" text-anchor="middle">7 Pin · UART4 · I2C3</text>
  <path class="bd-wire bd-wire--data" d="M192.0 332.0 L300.0 332.0"/>
  <circle class="bd-dot bd-dot--data" cx="300.0" cy="332.0" r="3"/>
  <rect class="bd-box bd-box--port" x="16" y="364" width="176" height="44" rx="8"/>
  <text class="bd-title" x="104.0" y="383.5" text-anchor="middle">I2C3</text>
  <text class="bd-sub" x="104.0" y="398.5" text-anchor="middle">4 Pin · JST-GH</text>
  <path class="bd-wire bd-wire--data" d="M192.0 386.0 L300.0 386.0"/>
  <circle class="bd-dot bd-dot--data" cx="300.0" cy="386.0" r="3"/>
  <rect class="bd-box bd-box--port" x="16" y="418" width="176" height="44" rx="8"/>
  <text class="bd-title" x="104.0" y="437.5" text-anchor="middle">SPI6</text>
  <text class="bd-sub" x="104.0" y="452.5" text-anchor="middle">11 Pin · 2 × CS</text>
  <path class="bd-wire bd-wire--data" d="M192.0 440.0 L300.0 440.0"/>
  <circle class="bd-dot bd-dot--data" cx="300.0" cy="440.0" r="3"/>
  <rect class="bd-box bd-box--port" x="16" y="472" width="176" height="44" rx="8"/>
  <text class="bd-title" x="104.0" y="491.5" text-anchor="middle">CAN1</text>
  <text class="bd-sub" x="104.0" y="506.5" text-anchor="middle">4 Pin · JST-GH</text>
  <path class="bd-wire bd-wire--data" d="M192.0 494.0 L300.0 494.0"/>
  <circle class="bd-dot bd-dot--data" cx="300.0" cy="494.0" r="3"/>
  <rect class="bd-box bd-box--port" x="16" y="526" width="176" height="44" rx="8"/>
  <text class="bd-title" x="104.0" y="545.5" text-anchor="middle">CAN2</text>
  <text class="bd-sub" x="104.0" y="560.5" text-anchor="middle">4 Pin · JST-GH</text>
  <path class="bd-wire bd-wire--data" d="M192.0 548.0 L300.0 548.0"/>
  <circle class="bd-dot bd-dot--data" cx="300.0" cy="548.0" r="3"/>
  <rect class="bd-box bd-box--port" x="16" y="580" width="176" height="44" rx="8"/>
  <text class="bd-title" x="104.0" y="599.5" text-anchor="middle">ETH</text>
  <text class="bd-sub" x="104.0" y="614.5" text-anchor="middle">4 Pin · 10/100 Mbps</text>
  <path class="bd-wire bd-wire--data" d="M192.0 602.0 L300.0 602.0"/>
  <circle class="bd-dot bd-dot--data" cx="300.0" cy="602.0" r="3"/>
  <rect class="bd-box bd-box--port" x="16" y="634" width="176" height="44" rx="8"/>
  <text class="bd-title" x="104.0" y="653.5" text-anchor="middle">AD&amp;IO</text>
  <text class="bd-sub" x="104.0" y="668.5" text-anchor="middle">8 Pin · ADC · CAP</text>
  <path class="bd-wire bd-wire--data" d="M192.0 656.0 L300.0 656.0"/>
  <circle class="bd-dot bd-dot--data" cx="300.0" cy="656.0" r="3"/>
  <rect class="bd-box bd-box--port" x="16" y="688" width="176" height="44" rx="8"/>
  <text class="bd-title" x="104.0" y="707.5" text-anchor="middle">A1-A8 PWM</text>
  <text class="bd-sub" x="104.0" y="722.5" text-anchor="middle">FMU outputs · DShot</text>
  <path class="bd-wire bd-wire--data" d="M192.0 710.0 L300.0 710.0"/>
  <circle class="bd-dot bd-dot--data" cx="300.0" cy="710.0" r="3"/>
  <rect class="bd-box bd-box--port" x="16" y="742" width="176" height="44" rx="8"/>
  <text class="bd-title" x="104.0" y="761.5" text-anchor="middle">USB</text>
  <text class="bd-sub" x="104.0" y="776.5" text-anchor="middle">Type-C · JST-GH</text>
  <path class="bd-wire bd-wire--data" d="M192.0 764.0 L300.0 764.0"/>
  <circle class="bd-dot bd-dot--data" cx="300.0" cy="764.0" r="3"/>
  <rect class="bd-box bd-box--port" x="16" y="796" width="176" height="44" rx="8"/>
  <text class="bd-title" x="104.0" y="815.5" text-anchor="middle">FMU DEBUG</text>
  <text class="bd-sub" x="104.0" y="830.5" text-anchor="middle">10 Pin · JST-SH · SWD</text>
  <path class="bd-wire bd-wire--data" d="M192.0 818.0 L300.0 818.0"/>
  <circle class="bd-dot bd-dot--data" cx="300.0" cy="818.0" r="3"/>
  <rect class="bd-box bd-box--port" x="16" y="850" width="176" height="44" rx="8"/>
  <text class="bd-title" x="104.0" y="869.5" text-anchor="middle">POWER A / B</text>
  <text class="bd-sub" x="104.0" y="884.5" text-anchor="middle">I2C1 / I2C2 monitors</text>
  <path class="bd-wire bd-wire--data" d="M192.0 872.0 L300.0 872.0"/>
  <circle class="bd-dot bd-dot--data" cx="300.0" cy="872.0" r="3"/>
  <path class="bd-wire bd-wire--data" d="M300.0 62.0 L300.0 872.0"/>
  <path class="bd-wire bd-wire--data" d="M300.0 467.0 L400.0 467.0"/>
  <path class="bd-arrow bd-arrow--data" d="M400.0 467.0L392.0 470.5L392.0 463.5Z"/>
  <rect class="bd-box bd-box--chip" x="868" y="40" width="176" height="44" rx="8"/>
  <text class="bd-title" x="956.0" y="59.5" text-anchor="middle">ICM-45686</text>
  <text class="bd-sub" x="956.0" y="74.5" text-anchor="middle">IMU · SPI2</text>
  <path class="bd-wire bd-wire--data" d="M868.0 62.0 L760.0 62.0"/>
  <circle class="bd-dot bd-dot--data" cx="760.0" cy="62.0" r="3"/>
  <rect class="bd-box bd-box--chip" x="868" y="94" width="176" height="44" rx="8"/>
  <text class="bd-title" x="956.0" y="113.5" text-anchor="middle">BMI088</text>
  <text class="bd-sub" x="956.0" y="128.5" text-anchor="middle">IMU · SPI3</text>
  <path class="bd-wire bd-wire--data" d="M868.0 116.0 L760.0 116.0"/>
  <circle class="bd-dot bd-dot--data" cx="760.0" cy="116.0" r="3"/>
  <rect class="bd-box bd-box--chip" x="868" y="148" width="176" height="44" rx="8"/>
  <text class="bd-title" x="956.0" y="167.5" text-anchor="middle">ICM-42688-P</text>
  <text class="bd-sub" x="956.0" y="182.5" text-anchor="middle">IMU · SPI1</text>
  <path class="bd-wire bd-wire--data" d="M868.0 170.0 L760.0 170.0"/>
  <circle class="bd-dot bd-dot--data" cx="760.0" cy="170.0" r="3"/>
  <rect class="bd-box bd-box--chip" x="868" y="202" width="176" height="44" rx="8"/>
  <text class="bd-title" x="956.0" y="221.5" text-anchor="middle">BMP581</text>
  <text class="bd-sub" x="956.0" y="236.5" text-anchor="middle">Barometer · I2C4</text>
  <path class="bd-wire bd-wire--data" d="M868.0 224.0 L760.0 224.0"/>
  <circle class="bd-dot bd-dot--data" cx="760.0" cy="224.0" r="3"/>
  <rect class="bd-box bd-box--chip" x="868" y="256" width="176" height="44" rx="8"/>
  <text class="bd-title" x="956.0" y="275.5" text-anchor="middle">MS5611</text>
  <text class="bd-sub" x="956.0" y="290.5" text-anchor="middle">Barometer · I2C2</text>
  <path class="bd-wire bd-wire--data" d="M868.0 278.0 L760.0 278.0"/>
  <circle class="bd-dot bd-dot--data" cx="760.0" cy="278.0" r="3"/>
  <rect class="bd-box bd-box--chip" x="868" y="310" width="176" height="44" rx="8"/>
  <text class="bd-title" x="956.0" y="329.5" text-anchor="middle">BMM350</text>
  <text class="bd-sub" x="956.0" y="344.5" text-anchor="middle">Magnetometer · I2C4</text>
  <path class="bd-wire bd-wire--data" d="M868.0 332.0 L760.0 332.0"/>
  <circle class="bd-dot bd-dot--data" cx="760.0" cy="332.0" r="3"/>
  <rect class="bd-box bd-box--chip" x="868" y="364" width="176" height="44" rx="8"/>
  <text class="bd-title" x="956.0" y="383.5" text-anchor="middle">FM25V02A</text>
  <text class="bd-sub" x="956.0" y="398.5" text-anchor="middle">FRAM · SPI5</text>
  <path class="bd-wire bd-wire--data" d="M868.0 386.0 L760.0 386.0"/>
  <circle class="bd-dot bd-dot--data" cx="760.0" cy="386.0" r="3"/>
  <rect class="bd-box bd-box--chip" x="868" y="418" width="176" height="44" rx="8"/>
  <text class="bd-title" x="956.0" y="437.5" text-anchor="middle">24LC64 × 2</text>
  <text class="bd-sub" x="956.0" y="452.5" text-anchor="middle">EEPROM · I2C4 / I2C3</text>
  <path class="bd-wire bd-wire--data" d="M868.0 440.0 L760.0 440.0"/>
  <circle class="bd-dot bd-dot--data" cx="760.0" cy="440.0" r="3"/>
  <rect class="bd-box bd-box--chip" x="868" y="472" width="176" height="44" rx="8"/>
  <text class="bd-title" x="956.0" y="491.5" text-anchor="middle">LAN8742A</text>
  <text class="bd-sub" x="956.0" y="506.5" text-anchor="middle">Ethernet PHY</text>
  <path class="bd-wire bd-wire--data" d="M868.0 494.0 L760.0 494.0"/>
  <circle class="bd-dot bd-dot--data" cx="760.0" cy="494.0" r="3"/>
  <rect class="bd-box bd-box--chip" x="868" y="526" width="176" height="44" rx="8"/>
  <text class="bd-title" x="956.0" y="545.5" text-anchor="middle">IMU HEATER</text>
  <text class="bd-sub" x="956.0" y="560.5" text-anchor="middle">BRD_HEAT_TARG</text>
  <path class="bd-wire bd-wire--data" d="M868.0 548.0 L760.0 548.0"/>
  <circle class="bd-dot bd-dot--data" cx="760.0" cy="548.0" r="3"/>
  <rect class="bd-box bd-box--chip" x="868" y="580" width="176" height="44" rx="8"/>
  <text class="bd-title" x="956.0" y="599.5" text-anchor="middle">microSD</text>
  <text class="bd-sub" x="956.0" y="614.5" text-anchor="middle">SDMMC · logging</text>
  <path class="bd-wire bd-wire--data" d="M868.0 602.0 L760.0 602.0"/>
  <circle class="bd-dot bd-dot--data" cx="760.0" cy="602.0" r="3"/>
  <path class="bd-wire bd-wire--data" d="M760.0 62.0 L760.0 602.0"/>
  <path class="bd-wire bd-wire--data" d="M760.0 467.0 L660.0 467.0"/>
  <path class="bd-arrow bd-arrow--data" d="M660.0 467.0L668.0 470.5L668.0 463.5Z"/>
  <rect class="bd-box bd-box--link" x="430" y="924" width="200" height="50" rx="8"/>
  <text class="bd-title" x="530.0" y="943.5" text-anchor="middle">FMU ↔ IOMCU</text>
  <text class="bd-sub" x="530.0" y="958.5" text-anchor="middle">USART6</text>
  <path class="bd-wire bd-wire--data" d="M530.0 894.0 L530.0 924.0"/>
  <path class="bd-arrow bd-arrow--data" d="M530.0 924.0L526.5 916.0L533.5 916.0Z"/>
  <rect class="bd-box bd-box--hub" x="400" y="1004" width="260" height="152" rx="12"/>
  <text class="bd-tag" x="414" y="1024">IO CO-PROCESSOR</text>
  <text class="bd-title bd-title--hub" x="414" y="1044">STM32F103</text>
  <text class="bd-sub" x="414" y="1064">RC input and M1-M8</text>
  <path class="bd-wire bd-wire--data" d="M530.0 974.0 L530.0 1004.0"/>
  <path class="bd-arrow bd-arrow--data" d="M530.0 1004.0L526.5 996.0L533.5 996.0Z"/>
  <rect class="bd-box bd-box--port" x="868" y="1004" width="176" height="44" rx="8"/>
  <text class="bd-title" x="956.0" y="1023.5" text-anchor="middle">DSM/SBUS RC</text>
  <text class="bd-sub" x="956.0" y="1038.5" text-anchor="middle">5 Pin · RC IN / OUT</text>
  <path class="bd-wire bd-wire--data" d="M868.0 1026.0 L760.0 1026.0"/>
  <circle class="bd-dot bd-dot--data" cx="760.0" cy="1026.0" r="3"/>
  <rect class="bd-box bd-box--port" x="868" y="1058" width="176" height="44" rx="8"/>
  <text class="bd-title" x="956.0" y="1077.5" text-anchor="middle">M1-M8 PWM</text>
  <text class="bd-sub" x="956.0" y="1092.5" text-anchor="middle">2.54 mm header</text>
  <path class="bd-wire bd-wire--data" d="M868.0 1080.0 L760.0 1080.0"/>
  <circle class="bd-dot bd-dot--data" cx="760.0" cy="1080.0" r="3"/>
  <rect class="bd-box bd-box--port" x="868" y="1112" width="176" height="44" rx="8"/>
  <text class="bd-title" x="956.0" y="1131.5" text-anchor="middle">IO DEBUG</text>
  <text class="bd-sub" x="956.0" y="1146.5" text-anchor="middle">10 Pin · JST-SH · SWD</text>
  <path class="bd-wire bd-wire--data" d="M868.0 1134.0 L760.0 1134.0"/>
  <circle class="bd-dot bd-dot--data" cx="760.0" cy="1134.0" r="3"/>
  <path class="bd-wire bd-wire--data" d="M760.0 1026.0 L760.0 1134.0"/>
  <path class="bd-wire bd-wire--data" d="M760.0 1080.0 L660.0 1080.0"/>
  <path class="bd-arrow bd-arrow--data" d="M660.0 1080.0L668.0 1083.5L668.0 1076.5Z"/>
  <path class="bd-wire bd-wire--data" d="M300 1196 H324"/>
  <text class="bd-sub" x="332" y="1200">Data / signal</text>
  <rect class="bd-box bd-box--hub" x="450" y="1189" width="24" height="14" rx="3"/>
  <text class="bd-sub" x="482" y="1200">Unit</text>
  <rect class="bd-box bd-box--chip" x="600" y="1189" width="24" height="14" rx="3"/>
  <text class="bd-sub" x="632" y="1200">Onboard IC</text>
  <rect class="bd-box bd-box--port" x="750" y="1189" width="24" height="14" rx="3"/>
  <text class="bd-sub" x="782" y="1200">Connector</text>
  <rect class="bd-box bd-box--link" x="900" y="1189" width="24" height="14" rx="3"/>
  <text class="bd-sub" x="932" y="1200">Inter-unit link</text>
</svg>
</div>
