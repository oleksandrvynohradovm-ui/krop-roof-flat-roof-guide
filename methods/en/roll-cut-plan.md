# Plan cuts and whole-roll purchases

Draft; technical and translation approval pending. ID roll-cut-plan · v0.3 · 2026-12-15

## Purpose and user intent

Compare feasible cutting plans and count purchased stock, laid membrane, scrap and reusable leftovers.

## Required and optional inputs

Roof surface dimensions in m, roll width and length, allowed direction, layer count, lap specification and required cuts with widths. For exact fixed-cut packing supply at most 12 full-width cut lengths, each positive and no longer than stock. Splitting needs an approved joint layout.

## Decision procedure

1. For continuous strips, N = max(1, ceiling((field width − side lap)/(sheet width − side lap))). For more than one strip, the final strip width is the remaining coverage plus its one overlap. A single strip has no side lap. Verify the finished width and cut lengths.
2. For each permitted orientation, list actual pieces, including specified end joints and staggering. Pack fixed full-width lengths into stock rolls by considering feasible assignments; the lowest valid count is optimal only for that fixed list. With more than 12 cuts use a documented heuristic and label optimality unproved.
3. Purchased area = whole rolls × roll width × length. Purchased area = laid cut area + discarded scrap + measured reusable offcuts. Side trimming can form a reusable offcut, not automatic scrap. Avoid counting leftover material as installed.
4. Compare both allowed directions and report differences in cuts, joints and leftover dimensions. Use each layer's own approved layout. This comparison cannot establish a global installation optimum.

## Examples and edge cases

For the 6 × 5 m example with 1 × 10 m stock and 0.10 m side laps, seven 5 m cuts require four rolls: 40 m² purchased, 33 m² laid, and 7 m² split between a 5 m² full-width remainder and a 2 m² side offcut if both are retained. Fixed lengths [6,6,4,4] pack into two 10 m rolls. A cut longer than stock needs a joint plan. In the opposite direction, six continuous 6 m cuts require six rolls when end joints are excluded; four rolls is preferable between these two permitted layouts.

## Output, uncertainty and escalation

Layout assumptions, piece list, whole rolls, laid area, scrap and dimensioned leftovers; exact or heuristic status. Round purchasing counts up to integers and keep material-area arithmetic unrounded until reporting.

## Sources and related methods

[membrane-laps: 2026-12-15](https://sweetondale.ua/wp-content/uploads/2026/04/12345zb.pdf)

[membrane-quantity](../../methods/en/membrane-quantity.md) · [bill-of-materials](../../methods/en/bill-of-materials.md)

[EN](../en/roll-cut-plan.md) · [UK](../uk/roll-cut-plan.md) · [RU](../ru/roll-cut-plan.md)
