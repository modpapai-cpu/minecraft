const mineflayer = require('mineflayer')

function createBot(){

const bot = mineflayer.createBot({
  host: '157.180.102.180',
  port: 21381,
  username: 'AFK_Bot'
})

bot.on('spawn', () => {
  console.log("Bot joined")

  setInterval(()=>{
    bot.setControlState('jump', true)
    setTimeout(()=>bot.setControlState('jump', false), 500)
  },30000)

})

bot.on('end', ()=>{
  console.log("Reconnecting...")
  setTimeout(createBot, 5000)
})

}

createBot()