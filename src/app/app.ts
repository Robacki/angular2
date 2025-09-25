import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angularrr');

  marki: string[] = []
  cars: Samochod[] = [
    new Samochod("porsche", "panamera", "2022", "spalinowe", "462", "hybryda", 450000, "porsche.jpg"),
    new Samochod("toyota", "corolla", "2013", "spalinowe", "132", "benzyna", 38000, "toyota.jpg"),
    new Samochod("honda", "cr-v", "2016", "spalinowe", "120", "diesel", 54000, "honda.jpg")

  ]
  ngOnInit(): void{
    this.marki = [...new Set(this.cars.map(c => c.marka))]
  }

  selected: string ="all"

  get filterCars(): Samochod[]{
    if(this.selected === "all") return this.cars;
    return this.cars.filter(c => c.marka === this.selected)
  }
}

export class Samochod{
  marka: string
  model: string
  rok: string
  moc: string
  rodzaj: string
  paliwo: string
  koszt: number
  zdj: string = "zdj.jpg"

  constructor(marka: string, model: string, rok: string, rodzaj: string, moc: string, paliwo: string, koszt: number, zdj: string){
      this.marka = marka
      this.model = model
      this.rok = rok;
      this.rodzaj = rodzaj
      this.moc = moc
      this.paliwo = paliwo
      this.koszt = koszt
      this.zdj = zdj ? zdj : this.zdj
    }

}
