function Turn_Right () {
    minibit.rotatems(mbRobotDirection.Right, 50, 275)
    minibit.stop(mbStopMode.Brake)
}
input.onButtonPressed(Button.A, function () {
    basic.pause(200)
    Drive_Cm(30)
    Turn_Left()
    Drive_Cm(23)
    Turn_Right()
    Drive_Cm(25)
    Turn_Right()
    Drive_Cm(28)
    Turn_Left()
    Drive_Cm(35)
})
function Turn_Left () {
    minibit.rotatems(mbRobotDirection.Left, 50, 250)
    minibit.stop(mbStopMode.Brake)
}
input.onSound(DetectedSound.Loud, function () {
    while (true) {
        if (minibit.sonar(mbPingUnit.Centimeters) > 4) {
            minibit.setLedColor(0xff0000)
            minibit.goms(mbDirection.Forward, 60, 200)
        } else {
            minibit.rotatems(mbRobotDirection.Left, 60, 400)
            minibit.ledClear()
            minibit.stop(mbStopMode.Brake)
        }
    }
})
function Drive_Cm (num: number) {
    minibit.goms(mbDirection.Forward, 50, num * 3.14 * 10)
    minibit.stop(mbStopMode.Brake)
}
input.onButtonPressed(Button.AB, function () {
    while (true) {
        if (minibit.sonar(mbPingUnit.Centimeters) < 5) {
            minibit.stop(mbStopMode.Coast)
        } else {
            minibit.go(mbDirection.Forward, 60)
        }
    }
})
input.onButtonPressed(Button.B, function () {
    control.reset()
})
minibit.mbBias(mbRobotDirection.Right, 10)
input.setSoundThreshold(SoundThreshold.Loud, 238)
loops.everyInterval(2000, function () {
	
})
