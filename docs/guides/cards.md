---
title: Make a card for each row
description: Design one card, and let it repeat for every product, person or event in your data.
---

# Make a card for each row

Products, people, events: you design one card, and Ori Fusion repeats it for each row of your data, with its own text, picture and link.

**You need** Ori Fusion 0.1.1-beta.7.3.3 or later, and a CSV or Excel file with one row for each card.

## 1. Prepare your file

For this example, the file `Menu.csv` has a column with the name of a picture, and the pictures are in the same folder:

| Cake | Price | Photo |
| --- | --- | --- |
| Lemon tart | 4.50 | lemon.jpg |
| Carrot cake | 3.80 | carrot.jpg |

## 2. Add the data, then the list

1. In the group **Data**, choose **Add CSV** or **Add Excel**, and choose the file.
2. Untick what your page does not need, and choose **Only add**.
3. In the same group, choose **List**.

![Three cards next to each other, each with a picture, a name and a price, and the settings of the list at the right](../../images/cards.png)

In **Settings** at the right, choose how many cards are **Next to each other**, and how many **Rows to show**.

## 3. Choose what each part shows

Click a text, a heading or a picture in any card. In **Settings**, **Shows** says which column it takes. Choose **Its own text** for words that are the same on every card.

What you change in **Style** changes in all cards.

For a picture:

- **Choose pictures...** finds pictures that are in another folder.
- **Described by** takes the picture description from a column, such as the name of the cake.

For a button or a link, **Leads to** takes its address from a column.

## When the data changes

Click the name of the data at the left, and choose **Update data**. New rows get a card by themselves.
