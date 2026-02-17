import { ResumeForm } from '../components/ResumeForm';
import { LivePreview } from '../components/LivePreview';
import { ATSScore } from '../components/ATSScore';
import { TemplatePicker } from '../components/TemplatePicker';
import { ColorPicker } from '../components/ColorPicker';

export function BuilderPage() {
  return (
    <div className="builder-page">
      <div className="builder-layout">
        <div className="builder-form-col">
          <ResumeForm />
        </div>
        <div className="builder-preview-col">
          <TemplatePicker />
          <ColorPicker />
          <ATSScore />
          <LivePreview />
        </div>
      </div>
    </div>
  );
}
