import Link from "next/link";
import Image from "next/image";
import { Card } from "@/components/ui/card";

interface PollGridProps {
    polls: {
      id: string;
      question: string;
      imageUrl: string | null;
      caption: string | null;
      createdAt: Date;
      author: {
        username: string | null; 
        image: string | null;
      };
      options: {
        id: string;
        optionText: string;
        votes: { userId: string }[];
      }[];
    }[];
  }
  
  export default function PollGrid({ polls }: PollGridProps) {
    if (polls.length === 0) {
      return <div className="text-white text-center">No polls yet</div>;
    }
  
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {polls.map((poll) => (
          <Link key={poll.id} href={`/polls/${poll.id}`}>
            <Card className="bg-zinc-900 text-white rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
              {poll.imageUrl && (
                <div className="relative h-40">
                  <Image
                    src={poll.imageUrl}
                    alt="Poll Image"
                    fill
                    className="object-cover"
                  />
                </div>
              )}
              <div className="p-4">
                <h3 className="text-lg font-semibold">{poll.question}</h3>
                <p className="text-gray-400 text-sm mt-2">
                  {poll.options.length} options
                </p>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    );
  }