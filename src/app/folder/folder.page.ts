import { Component, inject, input } from '@angular/core';
import { IonHeader, IonToolbar, IonButtons, IonMenuButton, IonTitle, IonContent, IonList, IonItem, IonItemSliding, IonItemOptions, IonItemOption, IonIcon, IonLabel } from '@ionic/angular';

import { Mail } from '../services/mail';

@Component({
  selector: 'app-folder',
  templateUrl: './folder.page.html',
  styleUrls: ['./folder.page.scss'],
  imports: [IonLabel, IonIcon, IonItemOption, IonItemOptions, IonItemSliding, IonItem, IonList, IonHeader, IonToolbar, IonButtons, IonMenuButton, IonTitle, IonContent],
})
export class FolderPage {
  readonly folder = input.required<string>();

  private mailService = inject(Mail);
  
  public iconList:string[] = [];
  public statusList:string[] = [];
  public emailList:any[] = [];


  ngOnInit():void{
    this.iconList = this.mailService.loadIcons();
    this.statusList = this.mailService.loadStatuses();
    // console.log(this.iconList);
    // console.log(this.statusList);

    this.emailList = this.mailService.emailList;
    // console.log(this.emailList);
  }

setStatus(emailId:number, statusId:number):void{


}

  
  
}
