import { Component, EventEmitter, Input, input, Output, output } from '@angular/core';
import { Auto } from '../../Interfaces/auto';
import { CurrencyPipe, NgClass, NgStyle } from '@angular/common';


@Component({
  selector: 'app-search-bar',
  imports: [CurrencyPipe, NgClass, NgStyle],
  templateUrl: './search-bar.html',
  styleUrl: './search-bar.css',
})
export class SearchBar {
@Input() autos: Auto[]=[]
@Output() onselectAuto= new EventEmitter<Auto>()
  selectedAutos:Auto[]=[]

selectAutoList(brand : string){
  this.selectedAutos=this.autos.filter(x=>
    x.brand.toLowerCase().startsWith(brand.toLowerCase()))
}
showDetails(auto:Auto)
{
  this.onselectAuto.emit(auto)
}

autoTitleStyle(auto:Auto){
  if(auto.power>=10)
    return{'background-color':'#f5f799ff'}
  else return{'background-color':'#ADD8E6'}
}
}