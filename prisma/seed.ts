import { prisma, Status } from '@/lib/db';

async function main() {
  const employees = [
    'Genos','Văn Khải','Hoàng Huy','Quyên','Dương Tân','Ngân','Thành Phát','Gia Huy','Đạt','Thành','Chính Nguyễn','Trần Nguyên Khang','Thạch Lâm'
  ];
  for (const name of employees) {
    await prisma.employee.upsert({
      where: { name },
      update: {},
      create: { name },
    });
  }
  console.log('Seeded employees:', employees.length);
}

main().then(()=>process.exit(0)).catch(e=>{console.error(e);process.exit(1);});
