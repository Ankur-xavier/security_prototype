import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

interface Student {
  id: string;
  name: string;
  course: string;
  batch: string;
  status: "Allowed" | "Rejected";
  profileImage?: string;
}

interface StudentDetailsModalProps {
  student: Student | null;
  isOpen: boolean;
  onClose: () => void;
}

export function StudentDetailsModal({ student, isOpen, onClose }: StudentDetailsModalProps) {
  console.log("StudentDetailsModal rendered with:", { student, isOpen });
  
  if (!student) {
    console.log("No student, returning null");
    return null;
  }
  
  console.log("Rendering dialog with student:", student.name);

  const isAllowed = student.status === "Allowed";
  const watermarkClass = isAllowed ? "watermark-allowed" : "watermark-rejected";
  const statusColor = isAllowed ? "bg-green-100 text-green-800 border-green-200" : "bg-red-100 text-red-800 border-red-200";

  if (!isOpen) {
    return null;
  }

  return (
    <>
      {/* Modal Overlay */}
      <div 
        className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        {/* Modal Content */}
        <div 
          className={`bg-white rounded-lg shadow-xl max-w-md w-full mx-auto ${watermarkClass} relative`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 z-20"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Header */}
          <div className="p-6 pb-4">
            <h2 className="text-center text-2xl text-primary font-semibold">
              Student Details
            </h2>
            <p className="text-center text-muted-foreground mt-2">
              Verification details for student access control
            </p>
          </div>
          
          <div className="space-y-6 px-6 pb-6 relative z-10">
            {/* Student Avatar */}
            <div className="flex justify-center">
              <Avatar className="w-24 h-24 border-4 border-primary/20">
                <AvatarImage src={student.profileImage} alt={student.name} />
                <AvatarFallback className="text-2xl bg-primary/10 text-primary">
                  {student.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                </AvatarFallback>
              </Avatar>
            </div>

            {/* Student Information */}
            <div className="space-y-4">
              <div className="text-center">
                <h3 className="text-xl font-semibold text-foreground">{student.name}</h3>
                <p className="text-muted-foreground">Student ID: {student.id}</p>
              </div>

              <div className="grid grid-cols-1 gap-3">
                <div className="bg-accent/50 p-3 rounded-lg">
                  <p className="text-sm text-muted-foreground">Course</p>
                  <p className="font-medium">{student.course}</p>
                </div>
                
                <div className="bg-accent/50 p-3 rounded-lg">
                  <p className="text-sm text-muted-foreground">Batch</p>
                  <p className="font-medium">{student.batch}</p>
                </div>
              </div>

              {/* Status Badge */}
              <div className="flex justify-center pt-2">
                <Badge 
                  className={`px-6 py-2 text-base font-semibold border ${statusColor}`}
                  variant="outline"
                >
                  {student.status.toUpperCase()}
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}