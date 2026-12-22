import Image from 'next/image';

const clients = [
  ['grainger', 'Grainger'],
  ['discovery-education', 'Discovery Education'],
  ['central-market', 'Central Market'],
  ['bump-boxes', 'Bump Boxes'],
  ['yum-brands', 'Yum! Brands'],
];

export default function Validators() {
  return (
    <section className="client-strip">
      <h2>Teams I’ve<br /> worked with</h2>
      {clients.map(([file, title]) => (
        <Image key={file} width={300} height={200} src={`/images/proof/${file}.png`}
          alt={title} sizes="160px" />
      ))}
    </section>
  );
}
