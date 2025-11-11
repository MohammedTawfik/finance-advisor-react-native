import { useClerk } from '@clerk/clerk-expo'
import { useRouter } from 'expo-router'
import { Text, TouchableOpacity } from 'react-native'

export const SignOutButton = () => {
  const { signOut } = useClerk()
  const router = useRouter()
  
  const handleSignOut = async () => {
    try {
      await signOut()
      router.replace('/(auth)/sign-in')
    } catch (err) {
      console.error(JSON.stringify(err, null, 2))
    }
  }
  
  return (
    <TouchableOpacity 
      onPress={handleSignOut}
      style={{ 
        backgroundColor: '#FF3B30', 
        padding: 12, 
        borderRadius: 5, 
        marginTop: 20 
      }}
    >
      <Text style={{ color: 'white', textAlign: 'center', fontSize: 16 }}>Sign out</Text>
    </TouchableOpacity>
  )
}