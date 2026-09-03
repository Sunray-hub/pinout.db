// Data definitions
const isBmp180Page = window.location.pathname.endsWith('bmp180.html');

const specs = [
  { label: 'CLASS', value: isBmp180Page ? 'Barometric Sensor' : 'Sensor', color: 'cyan' },
  { label: 'RANGE', value: isBmp180Page ? '300-1100 hPa' : '0-50°C', color: 'blue' },
  { label: 'PINS', value: isBmp180Page ? '4' : '3', color: 'purple' },
  { label: 'PROTOCOL', value: isBmp180Page ? 'I2C' : 'DHT', color: 'pink' }
];

const pins = [
  ...(isBmp180Page ? [
    { num: 1, name: 'VCC', description: 'Power supply: 1.8V to 3.6V', color: 'green' },
    { num: 2, name: 'GND', description: 'Ground reference (0V)', color: 'red' },
    { num: 3, name: 'SCL', description: 'I2C clock line', color: 'blue' },
    { num: 4, name: 'SDA', description: 'I2C data line', color: 'purple' }
  ] : [
    { num: 1, name: 'VCC', description: 'Power supply: +3.3V to +5V DC', color: 'green' },
    { num: 2, name: 'DATA', description: 'Digital output to microcontroller GPIO', color: 'blue' },
    { num: 3, name: 'GND', description: 'Ground reference (0V)', color: 'red' }
  ])
];

const sensors = [
  {
    name: 'DHT11',
    specs: [
      { label: 'TEMP RANGE', value: '0°C ~ 50°C' },
      { label: 'HUMIDITY', value: '20% ~ 80% RH' },
      { label: 'ACCURACY', value: '±5%' },
      { label: 'POWER', value: '3-5V' },
      { label: 'COST', value: '💰 Very Low', costColor: 'green' }
    ],
    description: 'Budget-friendly sensor ideal for hobbyist projects and learning. Perfect for basic environmental monitoring where precision isn\'t critical.',
    textColor: 'blue',
    gradientFrom: 'from-slate-900',
    gradientTo: 'to-blue-950',
    borderColor: 'border-blue-500/30',
    hoverBorder: 'hover:border-blue-500/60',
    headerGradient: 'from-blue-400 to-cyan-400'
  },
  {
    name: 'DHT22',
    specs: [
      { label: 'TEMP RANGE', value: '-40°C ~ 80°C' },
      { label: 'HUMIDITY', value: '0% ~ 100% RH' },
      { label: 'ACCURACY', value: '±2%' },
      { label: 'POWER', value: '3-5V' },
      { label: 'COST', value: '💰💰 Moderate', costColor: 'yellow' }
    ],
    description: 'Professional-grade sensor with superior accuracy and wider range. Ideal for serious projects requiring reliable environmental data collection.',
    textColor: 'purple',
    gradientFrom: 'from-slate-900',
    gradientTo: 'to-purple-950',
    borderColor: 'border-purple-500/30',
    hoverBorder: 'hover:border-purple-500/60',
    headerGradient: 'from-purple-400 to-pink-400'
  }
];

const wiringGuide = [
  {
    name: 'VCC (Pin 1)',
    description: 'Connect to +3.3V or +5V power supply',
    color: 'green'
  },
  {
    name: 'DATA (Pin 2)',
    description: 'Connect to GPIO pin with pull-up resistor (4.7kΩ recommended)',
    color: 'blue'
  },
  {
    name: 'GND (Pin 3)',
    description: 'Connect to ground/common reference point',
    color: 'red'
  }
];

// Generator functions
function renderSpecs() {
  const container = document.getElementById('specs-grid');
  container.innerHTML = specs.map(spec => `
    <div class="bg-slate-900/50 border border-${spec.color}-500/30 p-6 backdrop-blur hover:border-${spec.color}-500/60 transition">
      <p class="text-${spec.color}-400 font-mono text-sm mb-2">${spec.label}</p>
      <p class="text-2xl font-bold">${spec.value}</p>
    </div>
  `).join('');
}

function renderPins() {
  const container = document.getElementById('pin-details');
  container.innerHTML = pins.map(pin => `
    <div class="bg-${pin.color}-950/40 border border-${pin.color}-500/40 p-6 backdrop-blur-sm hover:border-${pin.color}-500/70 transition">
      <div class="flex items-start gap-4">
        <div class="w-10 h-10 bg-${pin.color}-500/20 flex items-center justify-center">
          <span class="text-${pin.color}-400 font-bold">${pin.num}</span>
        </div>
        <div>
          <h3 class="text-${pin.color}-300 font-bold text-lg font-mono">${pin.name}</h3>
          <p class="text-gray-300 text-sm mt-1">${pin.description}</p>
        </div>
      </div>
    </div>
  `).join('');
}

function renderComparison() {
  const container = document.getElementById('comparison-grid');
  container.innerHTML = sensors.map(sensor => `
    <div class="group bg-gradient-to-br ${sensor.gradientFrom} ${sensor.gradientTo} border ${sensor.borderColor} overflow-hidden ${sensor.hoverBorder} transition">
      <div class="h-1 bg-gradient-to-r ${sensor.headerGradient}"></div>
      <div class="p-8">
        <h3 class="text-2xl font-bold text-${sensor.textColor}-300 mb-6 font-mono">${sensor.name}</h3>
        
        <div class="space-y-4 mb-8">
          ${sensor.specs.map(spec => `
            <div class="flex justify-between items-center pb-3 border-b border-${sensor.textColor}-900/40">
              <span class="text-gray-400 text-sm font-mono">${spec.label}</span>
              <span class="text-${spec.costColor ? spec.costColor : sensor.textColor}-${spec.costColor ? '400' : '300'} font-bold">${spec.value}</span>
            </div>
          `).join('')}
        </div>

        <p class="text-gray-300 text-sm leading-relaxed">${sensor.description}</p>
      </div>
    </div>
  `).join('');
}

function renderWiring() {
  const container = document.getElementById('wiring-guide');
  container.innerHTML = wiringGuide.map(item => `
    <div class="bg-slate-950/50 p-6 border-l-4 border-${item.color}-500">
      <div class="font-mono text-${item.color}-400 font-bold mb-3">${item.name}</div>
      <p class="text-gray-300 text-sm">${item.description}</p>
    </div>
  `).join('');
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  renderSpecs();
  renderPins();
  renderComparison();
  renderWiring();
});
