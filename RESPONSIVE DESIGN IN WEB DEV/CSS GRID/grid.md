🔹 CSS Grid – Complete Guide

1. Grid Container Banana

.container {
  display: grid; /* ye grid start karega */
}

Kisi bhi parent element ko grid container banane ke liye display: grid use karte hain.

2. Grid Template Columns & Rows

Yaha decide karte ho ki kitne columns/rows chahiye aur unka size kya hoga.

.container {
  display: grid;
  grid-template-columns: 200px 200px 200px; /* 3 columns */
  grid-template-rows: 100px 100px;          /* 2 rows */
}

3. Fraction Units (fr)

fr = available space ka fraction.

grid-template-columns: 1fr 1fr 1fr; /* 3 equal columns */
grid-template-columns: 2fr 1fr;     /* 1st column double width */

4. Repeat() Function

Shortcut likhne ke liye:

for eg 
grid-template-columns: repeat(3, 1fr); /* same as 1fr 1fr 1fr */

5. Gap Between Items :-

.container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px; /* row + column gap */
}

6. Item Placement (grid-column & grid-row)

Tum kisi bhi grid item ko specific jagah place kar sakte ho.

.item1 {
  grid-column: 1 / 3; /* column 1 se column 3 tak */
  grid-row: 1 / 2;    /* row 1 se row 2 tak */
}

🔹 Grid Lines Samajho

Jab tum ek grid container banate ho, to grid ke andar lines ban jati hain (columns aur rows ke beech).
Har line ka ek number hota hai (1 se start).

Example:
Agar tumne grid-template-columns: repeat(3, 1fr); likha hai, matlab 3 columns hain → 4 vertical grid lines hongi:


    /* Box1 do columns lega */
    .box1 {
      grid-column: 1 / 3; /* line 1 se line 3 tak → 2 columns */
    }

    /* Box2 normal ek column lega */
    .box2 {
      grid-column: 3 / 4; /* line 3 se line 4 tak → sirf ek column */
    }
    .container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
}

10. Grid Areas (Named Layouts)

Tum grid ka ek map bana kar naam se place kar sakte ho.

.container {
  display: grid;
  grid-template-areas: 
    "header header"
    "sidebar main"
    "footer footer";
  grid-template-columns: 200px 1fr;
  grid-template-rows: 60px auto 60px;
}

.header  { grid-area: header; }
.sidebar { grid-area: sidebar; }
.main    { grid-area: main; }
.footer  { grid-area: footer; }


👉 Isse ek complete webpage layout banana easy ho jata hai.