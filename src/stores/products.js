import { defineStore } from 'pinia';

	export const useProductStore = defineStore('products', {
  state: function () {
    return {
      products: {
                    'IPHONE': {
                        title: 'IPhone 15',
                        prise: 10000
                    },
                    'VIVO': {
                        title: 'Vivo',
                        prise: 20000
                    },
                    'SAMSUNG': {
                        title: 'Samsung',
                        prise: 30000
                    }
                }
            }
        },
  getters: {
    product: function(state){
        
    }
  },
  actions: {
    addProduct(id, title, prise){
        this.products[id] = {
            title: title,
            prise: prise
        }
    }
  },
});