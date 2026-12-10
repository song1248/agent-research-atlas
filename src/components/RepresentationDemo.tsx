import { useEffect, useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

const findings = [
  { name: '결과 A', advice: '캐시 적용', evidence: '부하 테스트', latency: '실측' },
  { name: '결과 B', advice: '캐시 적용', evidence: '설계 가정', latency: '추정' },
  { name: '결과 C', advice: '질의 최적화', evidence: '실행 계획', latency: '미확인' },
];

export default function RepresentationDemo() {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  return (
    <figure className="research-demo">
      <figcaption>
        <span>표현 방식 비교</span>
        <small>가상 사례 · 같은 정보로 구성</small>
      </figcaption>
      <p>어느 결과가 응답 시간을 실제로 측정했는지 찾아보세요.</p>
      <Tabs defaultValue="table">
        <TabsList aria-label="데이터 표현 방식">
          <TabsTrigger value="table" disabled={!ready}>비교표</TabsTrigger>
          <TabsTrigger value="text" disabled={!ready}>문장</TabsTrigger>
        </TabsList>
        <TabsContent value="table">
          <div className="table-scroll">
            <table>
              <thead><tr><th scope="col">결과</th><th scope="col">제안</th><th scope="col">근거</th><th scope="col">응답 시간</th></tr></thead>
              <tbody>
                {findings.map(({ name, advice, evidence, latency }) => (
                  <tr key={name}><th scope="row">{name}</th><td>{advice}</td><td>{evidence}</td><td>{latency}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </TabsContent>
        <TabsContent value="text">
          <ul>
            {findings.map(({ name, advice, evidence, latency }) => (
              <li key={name}>{name}는 {evidence}에 근거해 ‘{advice}’ 방안을 제안했다. 응답 시간 항목은 ‘{latency}’로 기록됐다.</li>
            ))}
          </ul>
        </TabsContent>
      </Tabs>
    </figure>
  );
}
