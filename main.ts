input.onButtonPressed(Button.A, function () {
    Hlava.turn(Direction.Left, 90)
})
input.onButtonPressed(Button.B, function () {
    Hlava.turn(Direction.Right, 90)
})
let Hlava: game.LedSprite = null
Hlava = game.createSprite(0, 0)
let Jídlo = game.createSprite(randint(0, 4), randint(0, 4))
Jídlo.set(LedSpriteProperty.Blink, 100)
let Ocas: game.LedSprite[] = []
basic.pause(1000)
basic.forever(function () {
    Ocas.unshift(game.createSprite(Hlava.get(LedSpriteProperty.X), Hlava.get(LedSpriteProperty.Y)))
    Hlava.move(1)
    for (let hodnota of Ocas) {
        if (hodnota.isTouching(Hlava)) {
            game.gameOver()
        }
    }
    if (Hlava.isTouching(Jídlo)) {
        game.addScore(1)
        Jídlo.set(LedSpriteProperty.X, randint(0, 4))
        Jídlo.set(LedSpriteProperty.Direction, randint(0, 4))
    } else {
        Ocas[Ocas.length - 1].delete()
        Ocas.pop()
    }
    basic.pause(500)
})
