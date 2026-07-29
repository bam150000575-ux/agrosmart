import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
const prisma = new PrismaClient();
async function main() {
    console.log('🌱 Seeding AgroSmart 7-Table SPK Fuzzy MySQL Database...');
    // 1. Seed Demo User in `users`
    const hashedPassword = await bcrypt.hash('password123', 10);
    const user = await prisma.user.upsert({
        where: { email: 'mateo.rodriguez@agrosmart.id' },
        update: {},
        create: {
            email: 'mateo.rodriguez@agrosmart.id',
            password: hashedPassword,
            fullName: 'Mateo Rodriguez',
            role: 'FARMER',
            location: 'Pasuruan, Jawa Timur',
            avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
        },
    });
    // 2. Seed `tanaman`
    const padi = await prisma.tanaman.upsert({
        where: { namaTanaman: 'Oryza sativa (Padi)' },
        update: {},
        create: {
            namaTanaman: 'Oryza sativa (Padi)',
            namaLatin: 'Oryza sativa',
            kategori: 'Pangan Utama',
            deskripsi: 'Komoditas pangan utama dengan kebutuhan air tinggi dan pH netral.',
            optimalPhMin: 6.0,
            optimalPhMax: 7.5,
            optimalSuhuMin: 20.0,
            optimalSuhuMax: 32.0,
            optimalKelembapanMin: 60.0,
            optimalKelembapanMax: 85.0,
            waktuPanen: '110 - 120 Hari',
            imageUrl: 'https://images.unsplash.com/photo-1536657464919-892534f60d6e?auto=format&fit=crop&w=800&q=80',
        },
    });
    const jagung = await prisma.tanaman.upsert({
        where: { namaTanaman: 'Zea mays (Jagung)' },
        update: {},
        create: {
            namaTanaman: 'Zea mays (Jagung)',
            namaLatin: 'Zea mays',
            kategori: 'Palawija',
            deskripsi: 'Tanaman palawija yang membutuhkan suhu sedang dan kelembapan seimbang.',
            optimalPhMin: 5.8,
            optimalPhMax: 7.0,
            optimalSuhuMin: 22.0,
            optimalSuhuMax: 30.0,
            optimalKelembapanMin: 50.0,
            optimalKelembapanMax: 75.0,
            waktuPanen: '90 - 105 Hari',
            imageUrl: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=800&q=80',
        },
    });
    // 3. Seed `kriteria` (C1, C2, C3)
    await prisma.kriteria.upsert({
        where: { kodeKriteria: 'C1_PH' },
        update: {},
        create: {
            kodeKriteria: 'C1_PH',
            namaKriteria: 'Tingkat Keasaman Tanah (pH)',
            bobot: 0.40,
            satuan: 'pH',
        },
    });
    await prisma.kriteria.upsert({
        where: { kodeKriteria: 'C2_SUHU' },
        update: {},
        create: {
            kodeKriteria: 'C2_SUHU',
            namaKriteria: 'Suhu Lingkungan (°C)',
            bobot: 0.30,
            satuan: '°C',
        },
    });
    await prisma.kriteria.upsert({
        where: { kodeKriteria: 'C3_KELEMBAPAN' },
        update: {},
        create: {
            kodeKriteria: 'C3_KELEMBAPAN',
            namaKriteria: 'Kelembapan Udara (%)',
            bobot: 0.30,
            satuan: '% RH',
        },
    });
    // 4. Seed `rule_fuzzy`
    await prisma.ruleFuzzy.create({
        data: {
            tanamanId: padi.id,
            kondisiPh: '6.0 - 7.5 (Optimal)',
            kondisiSuhu: '20 - 32 °C (Optimal)',
            kondisiKelembapan: '60 - 85 % (Optimal)',
            rekomendasiNpk: '120N - 60P - 60K kg/ha',
            rekomendasiPengairan: 'Penyiraman 1x sehari (Pagi)',
            skorKesesuaian: 91,
        },
    });
    // 5. Seed `analisis`
    const analisis = await prisma.analisis.create({
        data: {
            userId: user.id,
            tanamanId: padi.id,
            ph: 6.8,
            suhu: 26.0,
            kelembapan: 74.0,
        },
    });
    // 6. Seed `hasil_analisis`
    await prisma.hasilAnalisis.create({
        data: {
            analisisId: analisis.id,
            tanamanId: padi.id,
            skorKesesuaian: 91,
            statusKesesuaian: 'Optimal',
            dosisNpk: '120N - 60P - 60K kg/ha',
            jadwalPengairan: 'Penyiraman 1x sehari (Pagi)',
            saranPerlakuanJson: JSON.stringify([
                'Kondisi pH 6.8 berada pada rentang netral yang mendukung penyerapan hara NPK.',
                'Pertahankan kelembapan 74% dengan sistem irigasi bergilir.'
            ]),
        },
    });
    // 7. Seed `riwayat`
    await prisma.riwayat.create({
        data: {
            userId: user.id,
            analisisId: analisis.id,
            ringkasanHasil: 'Analisis Padi Pasuruan Plot 3: 91% Match (Optimal)',
            status: 'Optimal',
        },
    });
    // Helper plot & sensors seeding for backward compatibility
    const plot = await prisma.fieldPlot.create({
        data: {
            userId: user.id,
            plotName: 'Sawah Utama Pasuruan - Plot #3',
            locationLat: -7.6453,
            locationLng: 112.9075,
            soilType: 'Aluvial / Lempung Berpasir',
            altitude: 250,
        },
    });
    await prisma.ioTSensor.createMany({
        data: [
            { plotId: plot.id, sensorName: 'Sensor pH & EC Lahan Utara', sensorType: 'Soil Sensor', status: 'ONLINE', battery: 94, lastReading: 'pH 6.8' },
            { plotId: plot.id, sensorName: 'Stasiun Weather & Kelembapan', sensorType: 'Weather Station', status: 'ONLINE', battery: 88, lastReading: '74% RH' },
        ]
    });
    console.log('✅ AgroSmart 7-Table SPK Fuzzy MySQL Database Seeding Completed!');
}
main()
    .catch((e) => {
    console.error('❌ Seeding Error:', e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
