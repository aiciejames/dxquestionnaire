<template>
  <div>
    <v-radio-group
      v-model="column"
      column
    >
      <v-radio
        label="Yes"
        value="Yes"
      ></v-radio>
      <v-radio
        label="No"
        value="No"
      ></v-radio>
    </v-radio-group>
  </div>
</template>

<script>
export default {
  name: 'DxsurveyChedroxiComRadio',

  data() {
    return {
      
    };
  },

  mounted() {
    
  },

  methods: {
    
  },
};
</script>

<style lang="scss" scoped>

</style>