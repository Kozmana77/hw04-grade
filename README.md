# hw04-grade

`grade.js` იღებს ქულას 0-დან 100-მდე და ბეჭდავს შეფასებას, ჩააბარა თუ არა სტუდენტმა, და მოკლე შეტყობინებას. გამსვლელი ქულაა 51.

## შეფასების სკალა

| ქულა | შეფასება |
|------|----------|
| 91-100 | A |
| 81-90 | B |
| 71-80 | C |
| 61-70 | D |
| 51-60 | E |
| 41-50 | FX |
| 0-40 | F |

## ტერმინალის გამოტანა

```
Score: 0 | Grade: F | not passed | Not passed, you need to study the material again.
Score: 50 | Grade: FX | not passed | Almost there, you can retake the exam.
Score: 51 | Grade: E | passed | Just enough to pass.
Score: 87 | Grade: B | passed | Very good.
Score: 90 | Grade: B | passed | Very good.
Score: 91 | Grade: A | passed | Excellent work!
Score: 100 | Grade: A | passed | Excellent work!
```

## სატესტო ცხრილი

| ქულა | მოსალოდნელი შეფასება | რა დაბეჭდა პროგრამამ |
|------|----------------------|----------------------|
| 0 | F, not passed | F, not passed |
| 50 | FX, not passed | FX, not passed |
| 51 | E, passed | E, passed |
| 87 | B, passed | B, passed |
| 90 | B, passed | B, passed |
| 91 | A, passed | A, passed |
| 100 | A, passed | A, passed |
