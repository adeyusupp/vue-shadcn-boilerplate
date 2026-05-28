<script setup lang="ts">
import StatCard from '@/components/dashboards/StatCard.vue';
import RevenueChart from '@/components/dashboards/RevenueChart.vue';
import { DollarSign, Users, Briefcase, TrendingUp } from 'lucide-vue-next';
</script>

<template>
  <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
    <StatCard
      label="Total Outstanding"
      value="Rp 12,4 M"
      delta="+8.2% vs bln lalu"
      :icon="DollarSign"
      tone="primary"
    />
    <StatCard label="Mitra Aktif" value="1.284" delta="+34 baru" :icon="Users" />
    <StatCard label="Pengajuan Bulan Ini" value="86" :icon="Briefcase" />
    <StatCard label="NPL Ratio" value="2,3%" delta="-0.4%" :icon="TrendingUp" />
  </div>

  <div class="mt-6">
    <RevenueChart />
  </div>
</template>
