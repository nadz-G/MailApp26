import { Service } from '@angular/core';

@Service()
export class Mail {

    public emailList:any[] = []; 
    public iconList:string[] = [];
    public statusList:string[] = [];
    public filteredList:any[] = [];

    constructor(){
        this.loadEmails();
    }

    filterEmails(folder:string):any[]{
        switch(folder){
            case "Inbox":
                {
                this.filteredList = this.emailList.filter(x => x.status == 1 || x.status == 0 || x.status == 3); // || means "or"
                break;
                }
                case "Sent":
                    {
                    this.filteredList = this.emailList.filter(
                    x => x.status == 2);
                    break;
                    }
                    case "Favorites":
                    {
                    this.filteredList = this.emailList.filter(
                    x => x.status == 3);
                    break;
                    }
                    case "Spam":
                    {
                    this.filteredList = this.emailList.filter(
                    x => x.status == 6);
                    break;
                    }
                default:
                    {
                    this.filteredList = this.emailList.filter(x => x.status == 1 || x.status == 0 || x.status == 3);
                    break;
                    }
    
    }
     return this.filteredList;
    
    }
    loadEmails():any[]{
        this.emailList = [
            {
                id:1,
                subject:"Hello",
                from:"Joe Bog",
                fromEmail:"joeborg@gmail.com",
                message:"asdf qwerty",
                status:0,
                icon:5
            },
            {
                id:2,
                subject:"Second email",
                from:"Jane Doe",
                fromEmail:"janedoe@gmail.com",
                message:"poipoi hello",
                status:0,
                icon:0
            },
        ];

        return this.emailList;
    }

    loadStatuses():string[]{
        this.statusList = ["unread","read","sent","favourites","archived","deleted","spam"];
        return this.statusList;
    }

    loadIcons():string[]{
        this.iconList = ["mail","mail-open","paper-plane","heart","archive","trash","warning"];
        return this.iconList;
    }


    setStatus(emailId:number, statusId:number):void{
        this.emailList.find(x => emailId).status = statusId;
        this.emailList.find(x => emailId).icon = statusId;
    }



}


