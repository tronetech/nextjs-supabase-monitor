export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      Boosts: {
        Row: {
          boost_status: number | null
          bot_name: string | null
          chain_id: number | null
          created_at: string
          customer_id: number
          deposit_amount: number | null
          finish_time: string | null
          id: number
          package_id: number
          pause: number | null
          payment_status: number | null
          pool_address: string | null
          poolTypeId: number | null
          remaining_amount: number | null
          start_time: string | null
          swap_amount: number | null
          token: string | null
          wallet_private_key: string | null
          wallet_public_key: string | null
        }
        Insert: {
          boost_status?: number | null
          bot_name?: string | null
          chain_id?: number | null
          created_at?: string
          customer_id: number
          deposit_amount?: number | null
          finish_time?: string | null
          id?: number
          package_id: number
          pause?: number | null
          payment_status?: number | null
          pool_address?: string | null
          poolTypeId?: number | null
          remaining_amount?: number | null
          start_time?: string | null
          swap_amount?: number | null
          token?: string | null
          wallet_private_key?: string | null
          wallet_public_key?: string | null
        }
        Update: {
          boost_status?: number | null
          bot_name?: string | null
          chain_id?: number | null
          created_at?: string
          customer_id?: number
          deposit_amount?: number | null
          finish_time?: string | null
          id?: number
          package_id?: number
          pause?: number | null
          payment_status?: number | null
          pool_address?: string | null
          poolTypeId?: number | null
          remaining_amount?: number | null
          start_time?: string | null
          swap_amount?: number | null
          token?: string | null
          wallet_private_key?: string | null
          wallet_public_key?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "CustomerPackages_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "Customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "CustomerPackages_package_id_fkey"
            columns: ["package_id"]
            isOneToOne: false
            referencedRelation: "Packages"
            referencedColumns: ["id"]
          },
        ]
      }
      Chains: {
        Row: {
          created_at: string
          id: number
          is_active: number | null
          name: string | null
          nativeToken: string | null
        }
        Insert: {
          created_at?: string
          id?: number
          is_active?: number | null
          name?: string | null
          nativeToken?: string | null
        }
        Update: {
          created_at?: string
          id?: number
          is_active?: number | null
          name?: string | null
          nativeToken?: string | null
        }
        Relationships: []
      }
      Customers: {
        Row: {
          ad_code: string | null
          base_referral_wallet: string | null
          bnb_referral_wallet: string | null
          created_at: string
          has_affiliate: boolean | null
          id: number
          is_affiliate: boolean | null
          referral_code: string | null
          referrer_customer_id: number | null
          sol_referral_wallet: string | null
          story_referral_wallet: string | null
          sui_referral_wallet: string | null
          telegram_id: string
          tron_referral_wallet: string | null
          xrp_referral_wallet: string | null
        }
        Insert: {
          ad_code?: string | null
          base_referral_wallet?: string | null
          bnb_referral_wallet?: string | null
          created_at?: string
          has_affiliate?: boolean | null
          id?: number
          is_affiliate?: boolean | null
          referral_code?: string | null
          referrer_customer_id?: number | null
          sol_referral_wallet?: string | null
          story_referral_wallet?: string | null
          sui_referral_wallet?: string | null
          telegram_id: string
          tron_referral_wallet?: string | null
          xrp_referral_wallet?: string | null
        }
        Update: {
          ad_code?: string | null
          base_referral_wallet?: string | null
          bnb_referral_wallet?: string | null
          created_at?: string
          has_affiliate?: boolean | null
          id?: number
          is_affiliate?: boolean | null
          referral_code?: string | null
          referrer_customer_id?: number | null
          sol_referral_wallet?: string | null
          story_referral_wallet?: string | null
          sui_referral_wallet?: string | null
          telegram_id?: string
          tron_referral_wallet?: string | null
          xrp_referral_wallet?: string | null
        }
        Relationships: []
      }
      CustomerWallets: {
        Row: {
          chain_id: number | null
          created_at: string
          customer_id: number | null
          id: number
          referral_wallet: string | null
        }
        Insert: {
          chain_id?: number | null
          created_at?: string
          customer_id?: number | null
          id?: number
          referral_wallet?: string | null
        }
        Update: {
          chain_id?: number | null
          created_at?: string
          customer_id?: number | null
          id?: number
          referral_wallet?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "CustomerWallets_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "Customers"
            referencedColumns: ["id"]
          },
        ]
      }
      Dexes: {
        Row: {
          chain_id: number | null
          created_at: string
          id: number
          is_active: number | null
          name: string | null
          order: number | null
          param_text: string | null
        }
        Insert: {
          chain_id?: number | null
          created_at?: string
          id?: number
          is_active?: number | null
          name?: string | null
          order?: number | null
          param_text?: string | null
        }
        Update: {
          chain_id?: number | null
          created_at?: string
          id?: number
          is_active?: number | null
          name?: string | null
          order?: number | null
          param_text?: string | null
        }
        Relationships: []
      }
      EventLogs: {
        Row: {
          created_at: string
          id: number
          log_level: string | null
          message: string | null
          name: string | null
          status_code: number | null
        }
        Insert: {
          created_at?: string
          id?: number
          log_level?: string | null
          message?: string | null
          name?: string | null
          status_code?: number | null
        }
        Update: {
          created_at?: string
          id?: number
          log_level?: string | null
          message?: string | null
          name?: string | null
          status_code?: number | null
        }
        Relationships: []
      }
      Logs: {
        Row: {
          boost_id: number | null
          created_at: string
          current_wallet: string | null
          id: number
          next_wallet: string | null
          thread_number: number | null
        }
        Insert: {
          boost_id?: number | null
          created_at?: string
          current_wallet?: string | null
          id?: number
          next_wallet?: string | null
          thread_number?: number | null
        }
        Update: {
          boost_id?: number | null
          created_at?: string
          current_wallet?: string | null
          id?: number
          next_wallet?: string | null
          thread_number?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "Logs_boost_id_fkey"
            columns: ["boost_id"]
            isOneToOne: false
            referencedRelation: "Boosts"
            referencedColumns: ["id"]
          },
        ]
      }
      Packages: {
        Row: {
          buy_only: boolean
          chain_id: number
          created_at: string
          id: number
          is_custom: boolean
          is_holders: boolean
          is_jito: boolean
          is_pubic: boolean
          is_trending: boolean
          name: string
          order: number
          poolType: number
          product_json: Json
        }
        Insert: {
          buy_only?: boolean
          chain_id?: number
          created_at?: string
          id?: number
          is_custom?: boolean
          is_holders?: boolean
          is_jito?: boolean
          is_pubic?: boolean
          is_trending?: boolean
          name?: string
          order?: number
          poolType?: number
          product_json: Json
        }
        Update: {
          buy_only?: boolean
          chain_id?: number
          created_at?: string
          id?: number
          is_custom?: boolean
          is_holders?: boolean
          is_jito?: boolean
          is_pubic?: boolean
          is_trending?: boolean
          name?: string
          order?: number
          poolType?: number
          product_json?: Json
        }
        Relationships: []
      }
      Referrals: {
        Row: {
          boost_id: number | null
          chain_id: number | null
          created_at: string
          fund_earned: string | null
          id: number
          referree_id: number | null
          referrer_id: number | null
        }
        Insert: {
          boost_id?: number | null
          chain_id?: number | null
          created_at?: string
          fund_earned?: string | null
          id?: number
          referree_id?: number | null
          referrer_id?: number | null
        }
        Update: {
          boost_id?: number | null
          chain_id?: number | null
          created_at?: string
          fund_earned?: string | null
          id?: number
          referree_id?: number | null
          referrer_id?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "Referrals_boost_id_fkey"
            columns: ["boost_id"]
            isOneToOne: false
            referencedRelation: "Boosts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "Referrals_referree_id_fkey"
            columns: ["referree_id"]
            isOneToOne: false
            referencedRelation: "Customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "Referrals_referrer_id_fkey"
            columns: ["referrer_id"]
            isOneToOne: false
            referencedRelation: "Customers"
            referencedColumns: ["id"]
          },
        ]
      }
      Rents: {
        Row: {
          base_treasury_wallet: string
          bot_name: string
          created_at: string
          customer_id: number
          id: number
          is_active: boolean
          sol_treasury_wallet: string
          sui_treasury_wallet: string
          xrp_treasury_wallet: string | null
        }
        Insert: {
          base_treasury_wallet: string
          bot_name: string
          created_at?: string
          customer_id: number
          id?: number
          is_active: boolean
          sol_treasury_wallet: string
          sui_treasury_wallet: string
          xrp_treasury_wallet?: string | null
        }
        Update: {
          base_treasury_wallet?: string
          bot_name?: string
          created_at?: string
          customer_id?: number
          id?: number
          is_active?: boolean
          sol_treasury_wallet?: string
          sui_treasury_wallet?: string
          xrp_treasury_wallet?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type PublicSchema = Database[Extract<keyof Database, "public">]

export type Tables<
  PublicTableNameOrOptions extends
    | keyof (PublicSchema["Tables"] & PublicSchema["Views"])
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof (Database[PublicTableNameOrOptions["schema"]]["Tables"] &
        Database[PublicTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? (Database[PublicTableNameOrOptions["schema"]]["Tables"] &
      Database[PublicTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : PublicTableNameOrOptions extends keyof (PublicSchema["Tables"] &
        PublicSchema["Views"])
    ? (PublicSchema["Tables"] &
        PublicSchema["Views"])[PublicTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  PublicTableNameOrOptions extends
    | keyof PublicSchema["Tables"]
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? Database[PublicTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : PublicTableNameOrOptions extends keyof PublicSchema["Tables"]
    ? PublicSchema["Tables"][PublicTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  PublicTableNameOrOptions extends
    | keyof PublicSchema["Tables"]
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? Database[PublicTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : PublicTableNameOrOptions extends keyof PublicSchema["Tables"]
    ? PublicSchema["Tables"][PublicTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  PublicEnumNameOrOptions extends
    | keyof PublicSchema["Enums"]
    | { schema: keyof Database },
  EnumName extends PublicEnumNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = PublicEnumNameOrOptions extends { schema: keyof Database }
  ? Database[PublicEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : PublicEnumNameOrOptions extends keyof PublicSchema["Enums"]
    ? PublicSchema["Enums"][PublicEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof PublicSchema["CompositeTypes"]
    | { schema: keyof Database },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends { schema: keyof Database }
  ? Database[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof PublicSchema["CompositeTypes"]
    ? PublicSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never
