import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const FeatureCard = ({ icon: Icon, title, description }) => (
  <Card className="bg-white/5 border-white/10 hover:border-blue-500/50 transition-colors">
    <CardHeader>
      <div className="w-10 h-10 rounded-lg bg-blue-600/20 flex items-center justify-center text-blue-400 mb-2">
        <Icon size={20} />
      </div>
      <CardTitle className="text-2xl font-bold text-white">{title}</CardTitle>
    </CardHeader>
    <CardContent>
      <p className="text-gray-400 text-xl leading-relaxed">{description}</p>
    </CardContent>
  </Card>
);