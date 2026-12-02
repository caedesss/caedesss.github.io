export interface PublicStock {code:string;name:string;unit:string;quantity:number;price:number}
export interface WebsiteInventory {version:1;operationId:string;updatedAt:string;missingCodes:string[];products:PublicStock[]}
