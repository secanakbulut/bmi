# bmi

![](docs/screenshot.png)

small bmi calculator. metric and imperial, with a body fat estimate from the deurenberg formula.
built one quiet sunday afternoon when i was bored of looking up the formula every time.

## what it does

- bmi from height and weight
- category (underweight, healthy, overweight, obese) using the standard WHO ranges
- body fat percentage estimate using deurenberg, which factors age and sex
- ideal weight range for your height (the 18.5 to 24.9 healthy band)
- a little bar that shows where you sit across the ranges
- metric or imperial toggle

## the math, briefly

```
BMI   = kg / m^2
BF%   = 1.20 * BMI + 0.23 * age - 10.8 * sex - 5.4   (sex: 1 male, 0 female)
ideal = 18.5 * h^2  to  24.9 * h^2   (kg)
```

deurenberg is a population estimate, not a body comp scan. for me it lands in roughly the
right neighborhood but it can be off by a few points either way, especially for very lean or
very muscular people. it's a sanity check, not a verdict.

## running it

no build step, no dependencies. just open the file.

```
git clone https://github.com/secanakbulut/bmi.git
cd bmi
open index.html
```

or drag `index.html` into a browser.

## files

- `index.html` markup
- `style.css` styles
- `app.js` all the logic

## not medical advice

this is a calculator i made for fun. bmi has well known limits (it doesn't know about muscle,
frame, or body composition) and the deurenberg number is a rough estimate. if a real number
matters, see a doctor.

## license

source available under PolyForm Noncommercial 1.0.0. personal and non-commercial use is fine,
no resale. see `LICENSE`.
