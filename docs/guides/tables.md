---
title: Show data in a table
description: Turn a CSV or Excel file into a table on your page, and update it when the file changes.
---

# Show data in a table

A price list, opening hours, results: put them on the page from a file, or type them.

**You need** Ori Fusion 0.1.1-beta.7.3.3 or later.

## From a CSV or Excel file

1. In the group **Data**, choose **Add CSV** or **Add Excel**, and choose the file.
2. For Excel, choose the **Sheet**. If the names of the columns are not in the first row, change **Names are in row**.
3. Untick what your page does not need. It then stays off the page and never goes online.
4. Click a name to change it.
5. Choose **Add as a table**.

![The window to add a CSV file: two of four columns are ticked, with the first rows below them](../../images/table-add.png)

What is hidden in Excel is left out. Old Excel files (`.xls`) do not work: open them in Excel, and save them as **Excel Workbook (.xlsx)**.

## Without a file

In the group **Data**, choose **SQL Table**. Type in the cells, or paste them from Excel. To paste the names too, start in the first field name. Then choose **Add as a table**.

For a small table with your own words, which nothing else uses, choose **Table** instead and type in it on the page.

## Change how it looks

Click the table. In **Settings** at the right you choose how many **Columns** and **Rows to show** it has, and whether it has a **Heading row**.

Click a cell to choose what its column **Shows**. What you change in **Style** for one row or cell of the data goes for all rows.

## When the file changes

The data of your project is at the left, below the layers.

1. Click its name there.
2. Choose **Update data**.

All tables, cards and charts that use it follow. If your page is online already, [publish it again](./publish.md#3-change-it-later).

A table that you typed opens there too, to change it. Then choose **Save changes**.

## Ask your agent

```text
In Ori Fusion, add the file C:\Users\me\Documents\Menu.xlsx to this page as a table. Show only the name and the price.
```

## More with the same data

- [Repeat a card for each row](./cards.md)
- [Make a chart](./charts.md)
