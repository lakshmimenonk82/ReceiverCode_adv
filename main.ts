radio.onReceivedString(function (cmd) {
    if (cmd == "F") {
        cuteBot.motors(30, 30)
        basic.showArrow(ArrowNames.North)
        cuteBot.colorLight(cuteBot.RGBLights.ALL, 0x00ff00)
    } else if (cmd == "B") {
        cuteBot.motors(-30, -30)
        basic.showArrow(ArrowNames.South)
        cuteBot.colorLight(cuteBot.RGBLights.ALL, 0xff0000)
        music.playTone(262, 100)
    } else if (cmd == "L") {
        cuteBot.motors(0, 30)
        basic.showArrow(ArrowNames.West)
        cuteBot.colorLight(cuteBot.RGBLights.RGB_L, 0xff0000)
        cuteBot.colorLight(cuteBot.RGBLights.RGB_R, 0x000000)
    } else if (cmd == "R") {
        cuteBot.motors(30, 0)
        basic.showArrow(ArrowNames.East)
        cuteBot.colorLight(cuteBot.RGBLights.RGB_L, 0x000000)
        cuteBot.colorLight(cuteBot.RGBLights.RGB_R, 0xffff00)
    } else if (cmd == "S") {
        cuteBot.motors(0, 0)
        basic.showIcon(IconNames.No)
        cuteBot.colorLight(cuteBot.RGBLights.ALL, 0xff0000)
        music.playTone(131, 200)
    } else if (cmd == "H") {
        basic.showIcon(IconNames.Surprised)
        music.playTone(988, 200)
        basic.pause(100)
        music.playTone(988, 200)
    }
})
radio.setGroup(7)
