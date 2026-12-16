export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      activities: {
        Row: {
          created_at: string
          detail: string | null
          id: string
          kind: string
          occurred_at: string
          semester: number
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          detail?: string | null
          id?: string
          kind: string
          occurred_at?: string
          semester: number
          title: string
        }
        Update: {
          created_at?: string
          detail?: string | null
          id?: string
          kind?: string
          occurred_at?: string
          semester?: number
          title?: string
        }
        Relationships: []
      }
      announcements: {
        Row: {
          body: string
          category: string
          created_at: string
          id: string
          posted_at: string
          posted_by: string
          semester: number | null
          title: string
        }
        ComputedFields: never
        Insert: {
          body: string
          category?: string
          created_at?: string
          id?: string
          posted_at?: string
          posted_by?: string
          semester?: number | null
          title: string
        }
        Update: {
          body?: string
          category?: string
          created_at?: string
          id?: string
          posted_at?: string
          posted_by?: string
          semester?: number | null
          title?: string
        }
        Relationships: []
      }
      assignments: {
        Row: {
          assigned_date: string
          created_at: string
          description: string | null
          due_date: string
          faculty: string
          id: string
          priority: string
          semester: number
          status: string
          subject_id: string | null
          subject_name: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          assigned_date?: string
          created_at?: string
          description?: string | null
          due_date: string
          faculty: string
          id?: string
          priority?: string
          semester: number
          status?: string
          subject_id?: string | null
          subject_name: string
          title: string
          updated_at?: string
        }
        Update: {
          assigned_date?: string
          created_at?: string
          description?: string | null
          due_date?: string
          faculty?: string
          id?: string
          priority?: string
          semester?: number
          status?: string
          subject_id?: string | null
          subject_name?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "assignments_subject_id_fkey"
            columns: ["subject_id"]
            isOneToOne: false
            referencedRelation: "subjects"
            referencedColumns: ["id"]
          },
        ]
      }
      attendance_records: {
        Row: {
          classes_attended: number
          classes_held: number
          created_at: string
          id: string
          period: string
          remarks: string | null
          roll_no: string
          semester: number
          student_name: string
          subject_name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          classes_attended?: number
          classes_held?: number
          created_at?: string
          id?: string
          period?: string
          remarks?: string | null
          roll_no: string
          semester: number
          student_name: string
          subject_name: string
          updated_at?: string
        }
        Update: {
          classes_attended?: number
          classes_held?: number
          created_at?: string
          id?: string
          period?: string
          remarks?: string | null
          roll_no?: string
          semester?: number
          student_name?: string
          subject_name?: string
          updated_at?: string
        }
        Relationships: []
      }
      deadlines: {
        Row: {
          category: string
          created_at: string
          detail: string | null
          due_date: string
          id: string
          semester: number
          title: string
          updated_at: string
          urgent: boolean
        }
        ComputedFields: never
        Insert: {
          category?: string
          created_at?: string
          detail?: string | null
          due_date: string
          id?: string
          semester: number
          title: string
          updated_at?: string
          urgent?: boolean
        }
        Update: {
          category?: string
          created_at?: string
          detail?: string | null
          due_date?: string
          id?: string
          semester?: number
          title?: string
          updated_at?: string
          urgent?: boolean
        }
        Relationships: []
      }
      faculty: {
        Row: {
          created_at: string
          department: string
          designation: string
          email: string | null
          id: string
          name: string
          phone: string | null
          role: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          department?: string
          designation?: string
          email?: string | null
          id?: string
          name: string
          phone?: string | null
          role?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          department?: string
          designation?: string
          email?: string | null
          id?: string
          name?: string
          phone?: string | null
          role?: string
          updated_at?: string
        }
        Relationships: []
      }
      materials: {
        Row: {
          created_at: string
          description: string | null
          downloads: number
          file_type: string
          file_url: string | null
          id: string
          semester: number
          size_label: string
          subject_id: string | null
          subject_name: string
          title: string
          unit_no: number | null
          uploaded_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          downloads?: number
          file_type?: string
          file_url?: string | null
          id?: string
          semester: number
          size_label?: string
          subject_id?: string | null
          subject_name: string
          title: string
          unit_no?: number | null
          uploaded_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          downloads?: number
          file_type?: string
          file_url?: string | null
          id?: string
          semester?: number
          size_label?: string
          subject_id?: string | null
          subject_name?: string
          title?: string
          unit_no?: number | null
          uploaded_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "materials_subject_id_fkey"
            columns: ["subject_id"]
            isOneToOne: false
            referencedRelation: "subjects"
            referencedColumns: ["id"]
          },
        ]
      }
      notes: {
        Row: {
          created_at: string
          faculty: string
          file_type: string
          file_url: string | null
          id: string
          pages: number
          semester: number
          size_label: string
          subject_id: string | null
          subject_name: string
          title: string
          unit_no: number | null
          uploaded_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          faculty: string
          file_type?: string
          file_url?: string | null
          id?: string
          pages?: number
          semester: number
          size_label?: string
          subject_id?: string | null
          subject_name: string
          title: string
          unit_no?: number | null
          uploaded_at?: string
        }
        Update: {
          created_at?: string
          faculty?: string
          file_type?: string
          file_url?: string | null
          id?: string
          pages?: number
          semester?: number
          size_label?: string
          subject_id?: string | null
          subject_name?: string
          title?: string
          unit_no?: number | null
          uploaded_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "notes_subject_id_fkey"
            columns: ["subject_id"]
            isOneToOne: false
            referencedRelation: "subjects"
            referencedColumns: ["id"]
          },
        ]
      }
      semesters: {
        Row: {
          created_at: string
          description: string | null
          id: string
          number: number
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          number: number
          title: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          number?: number
          title?: string
        }
        Relationships: []
      }
      subjects: {
        Row: {
          code: string
          created_at: string
          credits: number
          faculty: string
          id: string
          kind: string
          name: string
          semester: number
          short_name: string
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          credits?: number
          faculty: string
          id?: string
          kind?: string
          name: string
          semester: number
          short_name: string
        }
        Update: {
          code?: string
          created_at?: string
          credits?: number
          faculty?: string
          id?: string
          kind?: string
          name?: string
          semester?: number
          short_name?: string
        }
        Relationships: []
      }
      syllabus_units: {
        Row: {
          created_at: string
          hours: number
          id: string
          semester: number
          subject_id: string
          title: string
          topics: string[]
          unit_no: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          hours?: number
          id?: string
          semester: number
          subject_id: string
          title: string
          topics?: string[]
          unit_no: number
        }
        Update: {
          created_at?: string
          hours?: number
          id?: string
          semester?: number
          subject_id?: string
          title?: string
          topics?: string[]
          unit_no?: number
        }
        Relationships: [
          {
            foreignKeyName: "syllabus_units_subject_id_fkey"
            columns: ["subject_id"]
            isOneToOne: false
            referencedRelation: "subjects"
            referencedColumns: ["id"]
          },
        ]
      }
      timetable_slots: {
        Row: {
          created_at: string
          day: string
          day_order: number
          end_time: string
          faculty: string
          id: string
          is_lab: boolean
          room: string
          semester: number
          start_time: string
          subject_id: string | null
          subject_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          day: string
          day_order: number
          end_time: string
          faculty: string
          id?: string
          is_lab?: boolean
          room: string
          semester: number
          start_time: string
          subject_id?: string | null
          subject_name: string
        }
        Update: {
          created_at?: string
          day?: string
          day_order?: number
          end_time?: string
          faculty?: string
          id?: string
          is_lab?: boolean
          room?: string
          semester?: number
          start_time?: string
          subject_id?: string | null
          subject_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "timetable_slots_subject_id_fkey"
            columns: ["subject_id"]
            isOneToOne: false
            referencedRelation: "subjects"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_staff: { Args: { _user_id: string }; Returns: boolean }
    }
    Enums: {
      app_role: "student" | "faculty" | "admin"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["student", "faculty", "admin"],
    },
  },
} as const
