import { Injectable, NotFoundException } from '@nestjs/common';
import { Dealer } from './interfaces/dealer.interfaces';


@Injectable()
export class DealersService {
    private dealers: Dealer[] = [];
    private currentId = 1;
    create(data: any){
        const newDealer: Dealer = {
            id: this.currentId++,
            ...data,
        };
        this.dealers.push(newDealer);
    return newDealer;
    }
     findAll() {
    return this.dealers;
  }
   findOne(id: number) {
    const dealer = this.dealers.find(d => d.id === id);

    if (!dealer) throw new NotFoundException('Dealer not found');

    return dealer;
  }

   update(id: number, data: any) {
    const dealer = this.findOne(id);

    Object.assign(dealer, data);

    return dealer;
  }
  remove(id: number) {
    const index = this.dealers.findIndex(d => d.id === id);

    if (index === -1)
      throw new NotFoundException('Dealer not found');

    this.dealers.splice(index, 1);

    return {
      message: 'Dealer deleted successfully',
    };
  }
}

