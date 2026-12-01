<template>
  <div class="rm-home-clean">
    <div class="rm-clean-inner">
      <div class="rm-clean-left rm-clean-enter">
        <div class="rm-clean-tag mb-2">REJEKI MOTOR</div>

        <h1 class="rm-clean-title mb-2">
          Selamat Datang di <span>Beranda</span>
        </h1>

        <p class="rm-clean-desc mb-5">
          Gunakan menu di samping untuk mengakses data master, transaksi, retur, dan laporan.
        </p>

        <div class="rm-clean-clock">
          <div class="rm-clean-time">{{ formattedTime }}</div>
          <div class="rm-clean-date">{{ formattedDate }}</div>
        </div>
      </div>

      <div class="rm-clean-right rm-clean-enter" aria-hidden="true">
        <div class="rm-logo-stage">
          <!-- Cahaya Latar Lembut -->
          <div class="rm-backdrop-glow"></div>

          <!-- Cincin Busur Segmen Luar (Berputar Searah Jarum Jam) -->
          <svg class="rm-arc-ring-outer" viewBox="0 0 480 480">
            <circle
              cx="240"
              cy="240"
              r="231"
              fill="none"
              stroke="#fecaca"
              stroke-width="1.5"
            />
            <path
              d="M 240 9 A 231 231 0 0 1 436 121"
              fill="none"
              stroke="#dc2626"
              stroke-width="3.5"
              stroke-linecap="round"
            />
            <path
              d="M 240 471 A 231 231 0 0 1 44 359"
              fill="none"
              stroke="#ef4444"
              stroke-width="3.5"
              stroke-linecap="round"
            />
          </svg>

          <!-- Cincin Busur Segmen Dalam (Berputar Berlawanan Arah) -->
          <svg class="rm-arc-ring-inner" viewBox="0 0 480 480">
            <circle
              cx="240"
              cy="240"
              r="221"
              fill="none"
              stroke="#f87171"
              stroke-width="1.6"
              stroke-dasharray="3 11"
            />
            <path
              d="M 76 92 A 221 221 0 0 1 240 19"
              fill="none"
              stroke="#991b1b"
              stroke-width="2.6"
              stroke-linecap="round"
            />
            <path
              d="M 404 388 A 221 221 0 0 1 240 461"
              fill="none"
              stroke="#991b1b"
              stroke-width="2.6"
              stroke-linecap="round"
            />
          </svg>

          <!-- Lingkaran Logo Utama Besar + Anti-Gravity + Kilau -->
          <div class="rm-clean-logo-ring rm-anti-gravity-hero">
            <div class="rm-shine-sweep"></div>
            <v-img
              src="../assets/css/logo.png"
              alt="Logo Rejeki Motor"
              width="360"
              height="360"
              contain
              class="rm-logo-img rm-logo-float-zoom"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'HomeView',
  data() {
    return {
      now: new Date(),
      timerId: null,
    };
  },
  computed: {
    formattedTime() {
      const options = {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      };
      return this.now.toLocaleTimeString('id-ID', options).replace(/\./g, ':');
    },
    formattedDate() {
      const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      };
      return this.now.toLocaleDateString('id-ID', options);
    },
  },
  mounted() {
    this.timerId = setInterval(() => {
      this.now = new Date();
    }, 1000);
  },
  beforeDestroy() {
    if (this.timerId) {
      clearInterval(this.timerId);
    }
  },
};
</script>

<style scoped>
.rm-home-clean {
  min-height: 87vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #ffffff;
  border: 1px solid #ece5e5;
  border-radius: 14px;
  padding: 32px 40px;
  overflow: hidden;
}

.rm-clean-inner {
  width: 100%;
  max-width: 1180px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 44px;
}

.rm-clean-left {
  max-width: 420px;
}

.rm-clean-tag {
  display: inline-block;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.1em;
  color: #b91c1c;
  border-bottom: 2px solid #dc2626;
  padding-bottom: 3px;
}

.rm-clean-title {
  font-size: 1.9rem;
  font-weight: 900;
  color: #111827;
  line-height: 1.25;
}

.rm-clean-title span {
  color: #c62828;
}

.rm-clean-desc {
  font-size: 0.92rem;
  color: #4b5563;
  line-height: 1.6;
}

.rm-clean-clock {
  padding-left: 14px;
  border-left: 3px solid #dc2626;
}

.rm-clean-time {
  font-family: 'Courier New', Courier, monospace;
  font-size: 1.68rem;
  font-weight: 900;
  color: #111827;
  letter-spacing: 0.05em;
  font-variant-numeric: tabular-nums;
}

.rm-clean-date {
  font-size: 0.85rem;
  font-weight: 600;
  color: #6b7280;
  margin-top: 2px;
}

/* Stage Logo Lebih Besar & Cincin Busur Berputar */
.rm-logo-stage {
  position: relative;
  width: 480px;
  height: 480px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.rm-backdrop-glow {
  position: absolute;
  width: 430px;
  height: 430px;
  border-radius: 999px;
  background: radial-gradient(circle, rgba(220, 38, 38, 0.18) 0%, rgba(254, 202, 202, 0.08) 65%, transparent 78%);
  animation: rmGlowPulse 3.8s ease-in-out infinite;
}

.rm-arc-ring-outer {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  animation: rmSpinCW 14s linear infinite;
}

.rm-arc-ring-inner {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  animation: rmSpinCCW 10s linear infinite;
}

.rm-clean-logo-ring {
  position: relative;
  width: 432px;
  height: 432px;
  border-radius: 999px;
  background: radial-gradient(circle at 35% 28%, #ffffff 0%, #fff7f7 76%, #fee2e2 100%);
  border: 2px solid #f1dcdc;
  box-shadow:
    0 30px 56px -14px rgba(185, 28, 28, 0.24),
    inset 0 2px 16px rgba(255, 255, 255, 0.95);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  transition: transform 0.35s ease, box-shadow 0.35s ease;
}

.rm-logo-stage:hover .rm-clean-logo-ring {
  box-shadow:
    0 36px 64px -12px rgba(185, 28, 28, 0.32),
    inset 0 2px 16px rgba(255, 255, 255, 0.95);
}

.rm-anti-gravity-hero {
  animation: rmAntiGravityHero 4.6s ease-in-out infinite;
}

.rm-logo-img {
  position: relative;
  z-index: 2;
}

.rm-logo-float-zoom {
  animation: rmLogoZoomPulse 4.2s ease-in-out infinite;
}

/* Kilau Sapuan Diagonal */
.rm-shine-sweep {
  position: absolute;
  top: -30%;
  left: -80%;
  width: 46%;
  height: 160%;
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(255, 255, 255, 0.2) 35%,
    rgba(255, 255, 255, 0.74) 50%,
    rgba(255, 255, 255, 0.2) 65%,
    transparent 100%
  );
  transform: rotate(22deg);
  z-index: 3;
  pointer-events: none;
  animation: rmShineSweep 4s ease-in-out infinite;
}

.rm-clean-enter {
  animation: rmCleanFade 0.35s ease both;
}

@keyframes rmCleanFade {
  0% {
    opacity: 0;
    transform: translateY(6px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes rmAntiGravityHero {
  0%, 100% {
    transform: translateY(0px) rotate(0deg);
  }
  50% {
    transform: translateY(-18px) rotate(1.6deg);
  }
}

@keyframes rmLogoZoomPulse {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.04);
  }
}

@keyframes rmSpinCW {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

@keyframes rmSpinCCW {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(-360deg);
  }
}

@keyframes rmGlowPulse {
  0%, 100% {
    transform: scale(0.95);
    opacity: 0.72;
  }
  50% {
    transform: scale(1.09);
    opacity: 1;
  }
}

@keyframes rmShineSweep {
  0% {
    left: -80%;
    opacity: 0;
  }
  20% {
    opacity: 1;
  }
  55%, 100% {
    left: 140%;
    opacity: 0;
  }
}

@media (max-width: 1180px) {
  .rm-logo-stage {
    width: 390px;
    height: 390px;
  }

  .rm-backdrop-glow {
    width: 350px;
    height: 350px;
  }

  .rm-clean-logo-ring {
    width: 352px;
    height: 352px;
  }

  .rm-clean-logo-ring >>> .v-image {
    max-width: 290px;
    max-height: 290px;
  }
}

@media (max-width: 860px) {
  .rm-home-clean {
    padding: 24px 20px;
  }

  .rm-clean-inner {
    flex-direction: column-reverse;
    text-align: center;
    gap: 24px;
  }

  .rm-clean-clock {
    padding-left: 0;
    border-left: 0;
    border-top: 2px solid #fecaca;
    padding-top: 12px;
  }

  .rm-logo-stage {
    width: 280px;
    height: 280px;
  }

  .rm-backdrop-glow {
    width: 252px;
    height: 252px;
  }

  .rm-clean-logo-ring {
    width: 254px;
    height: 254px;
  }

  .rm-clean-logo-ring >>> .v-image {
    max-width: 206px;
    max-height: 206px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .rm-clean-enter,
  .rm-backdrop-glow,
  .rm-arc-ring-outer,
  .rm-arc-ring-inner,
  .rm-anti-gravity-hero,
  .rm-logo-float-zoom,
  .rm-shine-sweep {
    animation: none !important;
  }
}
</style>