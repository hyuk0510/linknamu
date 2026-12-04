import { MongoClient } from "mongodb";

type ClickDoc = { _id: string; count: number };

// 개발 모드에서 코드가 다시 로드되어도 연결을 재사용하기 위해 global에 보관
const globalForMongo = globalThis as unknown as { mongoClient?: MongoClient };

function clicksCollection() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI 환경 변수가 없습니다.");

  globalForMongo.mongoClient ??= new MongoClient(uri, {
    serverSelectionTimeoutMS: 5000,
  });
  return globalForMongo.mongoClient.db().collection<ClickDoc>("clicks");
}

export async function getClicks(): Promise<Record<string, number>> {
  const docs = await clicksCollection().find().toArray();
  return Object.fromEntries(docs.map((doc) => [doc._id, doc.count]));
}

export async function addClick(id: string): Promise<number> {
  const doc = await clicksCollection().findOneAndUpdate(
    { _id: id },
    { $inc: { count: 1 } },
    { upsert: true, returnDocument: "after" },
  );
  return doc?.count ?? 0;
}
