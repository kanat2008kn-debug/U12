<template>
  Продукты {{ productId }}
  <h4>{{ productsStore.products[productId].title }}</h4>
  <p>{{ products[productId].prise }}</p>

</template>

<script>
import { useProductsStore } from '@stores/products';
    export default {
        data(){
            return{
                useProductStore: useProductsStore(),
                productId: this.$route.params.id,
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
        watch: {
            '$route.params.id': function(newProductId){
                this.productId = newProductId
            }
        }
    }
</script>

<style scoped>
  
</style>