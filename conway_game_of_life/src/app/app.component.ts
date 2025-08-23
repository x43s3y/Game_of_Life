import { Component, OnInit } from '@angular/core';
import { interval, Subscription } from 'rxjs';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  public columnCount: number = 0
  public currentCells: number[][] = []
  private updatedCells: number[][] = []
  private cellSize: number = 20
  private rowCount: number = 0
  private width: number = 500
  private height: number = 500
  private loopSub!: Subscription;
  
  ngOnInit(): void {
    this.columnCount = Math.floor(this.width / this.cellSize);
    this.rowCount = Math.floor(this.height / this.cellSize);

    this.currentCells = Array.from({ length: this.columnCount }, () =>
      Array(this.rowCount).fill(0)
    );
    this.updatedCells = Array.from({ length: this.columnCount }, () =>
      Array(this.rowCount).fill(0)
    );

    for (let r = 0; r < this.rowCount; r++) {
      for (let c = 0; c < this.columnCount; c++) {
        this.currentCells[r][c] = Math.random() < 0.25 ? 1 : 0;
      }
    }

    this.loopSub = interval(1000).subscribe(() => {
      this.generate();
      let temp = this.currentCells
      this.currentCells = this.updatedCells
      this.updatedCells = temp
    });
  }

  private generate() {
    for(let c = 0; c < this.columnCount; c++) {
      for (let r = 0; r < this.rowCount; r++) {
        const cellAt = (cc: number, rr: number) =>
          (cc >= 0 && cc < this.columnCount && rr >= 0 && rr < this.rowCount)
            ? this.currentCells[cc][rr]
            : 0;

        const livingNeighbours =
          cellAt(c-1, r-1) + cellAt(c-1, r) + cellAt(c-1, r+1) +
          cellAt(c+1, r-1) + cellAt(c+1, r) + cellAt(c+1, r+1) +
          cellAt(c,   r-1) + cellAt(c,   r+1)
        
        if(livingNeighbours < 2 || livingNeighbours > 3) {
          this.updatedCells[c][r] = 0
        } else if(livingNeighbours === 3) {
          this.updatedCells[c][r] = 1
        } else {
          this.updatedCells[c][r] = this.currentCells[c][r]
        }
      }
    }
  }

  ngOnDestroy() {
    this.loopSub.unsubscribe();
  }
}
