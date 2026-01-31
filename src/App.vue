<template>
  <h2>Шапка</h2>
  <router-view></router-view>
  <h3>Футер</h3>
  <ul>
    <li>
      <router-link :to="{name: 'home'}">Главная страница</router-link>
    </li>
    <li>
      <router-link :to="{name: 'second'}">Вторая страница</router-link>
    </li>
    <li>
      <router-link :to="{name: 'tri'}">Третья страница</router-link>
    </li>
    <div>-----------
      <li>
        <router-link :to="{name: 'products', params:{id:'IPHONE'}}">IPHONE</router-link>
      </li>
      <li>
        <router-link :to="{name: 'products', params:{id:'SAMSUNG'}}">SAMSUNG</router-link>
      </li>
      <li>
        <router-link :to="{name: 'products', params:{id:'VIVO'}}">VIVO</router-link>
      </li>
    </div>
  </ul>
</template>

<script>

</script>

<style scoped>
  
</style>
